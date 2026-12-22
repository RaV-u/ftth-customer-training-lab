import argparse
from pathlib import Path
from re import search

from playwright.sync_api import expect, sync_playwright

parser = argparse.ArgumentParser()
parser.add_argument("--browser-executable")
parser.add_argument("--channel", choices=["msedge", "chromium"])
parser.add_argument("--screenshot", type=Path)
parser.add_argument("--url", default=(Path(__file__).resolve().parents[1] / "index.html").as_uri())
args = parser.parse_args()


def click(group, name):
    group.get_by_role("button", name=name, exact=True).click()


def tab(page, name):
    click(page.locator("#tabs"), name)


def perform_call(page, index, row):
    page.get_by_role("button", name="طلبات العملاء", exact=True).click()
    click(page.locator("#jobs article").nth(index), "ابدأ المكالمة")
    if index == 0:
        tab(page, "قرار المكالمة")
        click(page.locator("#ops"), "تأكيد وإنهاء المكالمة")
        expect(page.locator("#result")).to_contain_text("ناقصك خطوة")
        tab(page, "BSS")
    key = row[1]
    ops = page.locator("#ops")
    for name in ("Overview", "Supplementary Offering"):
        click(ops, name)
    order_case = key in ("home", "sd", "fo")
    if key == "bill":
        click(ops, "Billing")
    elif order_case:
        tab(page, "OM")
        click(ops, "Current Activity")
    else:
        tab(page, "CST 360")
        click(ops, "Port Details")
        tab(page, "ASSIA")
        ops.get_by_label("Account Number").fill(f"ACC-{7301 + index}")
        if index == 0:
            page.reload()
            expect(ops.get_by_label("Account Number")).to_have_value("ACC-7301")
        click(ops, "Search")
        click(ops, "OLT Diagnostics")
        click(ops, "Real Time Diagnostics")
        tab(page, "IR Report Cases")
        ops.get_by_label("Hostname").fill(f"LAB-CAI-0{index % 4 + 1}")
        click(ops, "Search IR")
        if key not in ("out", "group"):
            tab(page, "Ticket Maker")
            click(ops, "سؤال العميل عن اللمبات والتوصيلات")
            if key != "unms":
                tab(page, "CST 360")
                click(ops, "Port Actions")
                click(ops, "Get All Online Values")
                click(ops, "Get Serial on Port")
            if key in ("wcap", "mig", "recent"):
                tab(page, "OM")
                click(ops, "Current Activity")
                tab(page, "CST 360")
                click(ops, "Subscriber Database Logs")

    needs_adf = key in ("down", "wcap", "voice", "mig", "weak", "open", "scope")
    if needs_adf:
        tab(page, "ADF")
        ops.get_by_label("City Code").fill("02")
        ops.get_by_label("Tel No", exact=True).fill(str(55501001 + index))
        click(ops, "Search")
        tab(page, "Ticket Maker")
        ops.get_by_label("Customer Name").fill(["نور", "سارة", "كريم", "هاني"][index % 4] + " عادل")
        ops.get_by_label("ONT Model").fill("HG8145V5" if index % 2 else "F670L")
        mode = "wcap" if key in ("wcap", "voice", "mig") else "weak" if key == "weak" else "down"
        ops.get_by_label("Physical • Problem").select_option(mode)
        ops.get_by_label("Check Line State from ASSIA").select_option("In Service" if key == "weak" else "Out of Service")
        click(ops, "Generate Update")
        expect(ops.locator("#update")).not_to_have_value("")
        if key == "scope":
            click(ops, "Broadband")
            ops.locator("#wiki").check()
            click(ops, "Create SLS Ticket")
        else:
            click(ops, "افتح ADF")
            click(ops, "Update Complain" if key == "open" else "Create Complain")
            if key != "open":
                ops.get_by_label("Complain Side Code").fill("20FTTH")
                ops.get_by_label("Complain Type Code").select_option({"down": "51", "weak": "52", "wcap": "55"}[mode])
                ops.get_by_label("Follow Up No").fill("01000000001")
                if key != "voice":
                    ops.get_by_label("Mobile No").fill("01000000002")
                    ops.get_by_label("Secondary Tel No").fill("01000000002")
            click(ops, "إدراج آخر تحديث")
            click(ops, "Save")

    tab(page, "قرار المكالمة")
    needs_tt = key in ("sd", "fo", "dup", "unms")
    if needs_tt:
        ops.get_by_label("Assignment").select_option(key)
        ops.get_by_label("Ticket Notes").fill("ملاحظة اختبار على سجل تدريبي")
        click(ops, "Save Ticket")
    if needs_adf or needs_tt:
        reference = search(r"(?:ADF|SLS|TT)-\d+", ops.locator(".message").all_text_contents()[-1])
        assert reference, ops.inner_text()
        ops.locator("#ref").fill(reference.group())
    if needs_adf and key not in ("scope", "open"):
        ops.locator("#sla").select_option("48" if mode == "wcap" else "24")
        ops.locator("#power").check()
    if key in ("fo", "sd"):
        ops.locator("#delay").select_option("24" if key == "fo" else "72")
    ops.locator("#action").select_option("wcap" if key in ("voice", "mig") else key)
    ops.locator("#tell").check()
    click(ops, "تأكيد وإنهاء المكالمة")
    expect(ops).to_contain_text("اكتملت المكالمة")
    print("Manual call:", key, flush=True)


with sync_playwright() as runner:
    browser = runner.chromium.launch(executable_path=args.browser_executable, channel=args.channel)
    page = browser.new_page()
    page.set_default_timeout(4500)
    errors = []
    page.on("pageerror", lambda error: errors.append(error.stack or str(error)))
    page.goto(args.url)
    expect(page.locator("body")).to_have_attribute("data-release", "operations-console-4")
    if args.channel == "msedge":
        user_agent = page.evaluate("navigator.userAgent")
        assert "Edg/" in user_agent, user_agent
        print("Microsoft Edge:", browser.version, flush=True)
    cases, tools, _, scenarios = page.evaluate("window.FieldLab")
    assert len(cases) == 16 and len(scenarios) == 25
    for index, row in enumerate(cases):
        perform_call(page, index, row)
    page.reload()
    expect(page.locator("#ops")).to_contain_text("اكتملت المكالمة")
    click(page, "طلبات العملاء")
    expect(page.locator("#score")).to_contain_text("16 / 16")
    click(page, "الأدوات الحرة")
    frame = page.frame_locator("#sim")
    for title in ("Customer 360", "CST360", "BSS", "TTS", "OM Tool", "ASSIA", "HDM", "Billing & Payments", "Physical Cases", "Logical Cases", "Source Library", "Wiki Guide", "Source Conflicts", "Screen Registry", "Source Coverage Dashboard"):
        frame.locator("#navigation").get_by_role("link", name=title, exact=True).click()
        expect(frame.locator("#workspace").get_by_role("heading", name=title, exact=True).first).to_be_visible()
    frame.locator("#navigation").get_by_role("link", name="Customer Lookup", exact=True).click()
    customer_search = frame.locator('[data-form="customers"]')
    customer_search.locator('input[name="query"]').fill("LAB-009")
    click(customer_search, "Search")
    frame.get_by_role("button", name="مينا ميخائيل LAB-009", exact=True).click()
    expects_customer = frame.get_by_role("heading", name="مينا ميخائيل", exact=True)
    expect(expects_customer).to_be_visible()
    expect(frame.locator(".profile-identity")).to_contain_text("ACC-009")
    expect(frame.locator(".overview-panels .quota-value strong")).to_contain_text("92")
    expect(frame.locator(".overview-panels")).to_contain_text("68 Mbps")
    click(frame.locator("#workspace"), "Consumption")
    click(frame.locator("#workspace"), "Check Details")
    expect(frame.get_by_role("dialog")).to_contain_text("LAB-009")
    click(frame.get_by_role("dialog"), "Close dialog")
    frame.locator("#navigation").get_by_role("link", name="OM Tool", exact=True).click()
    order_search = frame.locator('[data-form="orders-search"]')
    order_search.locator('input[name="query"]').fill("ORD-001")
    order_search.get_by_label("Subscriber Type").select_option("Fixed Voice")
    click(order_search, "Search")
    click(frame, "ORD-001")
    expect(frame.get_by_role("dialog").get_by_label("Current Activity")).to_have_value("Survey")
    click(frame.get_by_role("dialog"), "Close dialog")
    print("Customer Lookup, Customer 360 consumption and OM order search", flush=True)
    frame.locator("#navigation").get_by_role("link", name="CST360", exact=True).click()
    expect(frame.locator(".subscriber-strip")).to_contain_text("DSL-009")
    click(frame, "NST")
    click(frame, "Query AAA Session")
    expect(frame.locator("#workspace")).to_contain_text("Framed IP address")
    frame.locator("#navigation").get_by_role("link", name="Billing & Payments", exact=True).click()
    click(frame, "Free Resource")
    expect(frame.locator("#workspace")).to_contain_text("Remaining Amount")
    frame.locator("#navigation").get_by_role("link", name="TTS", exact=True).click()
    search_form = frame.locator('[data-form="tts-search"]')
    for mode, value in [
        ("Ticket Number", "TT-009"), ("DSL Phone", "DSL-009"),
        ("Account Number", "ACC-009"), ("User Name", "مينا ميخائيل"),
        ("Domain Name", "LAB.INVALID"), ("FCC ID", "FCC-009")
    ]:
        search_form.get_by_label("Search by").select_option(mode)
        search_form.locator('input[name="query"]').fill(value)
        click(search_form, "Search")
        expect(frame.get_by_role("button", name="TT-009", exact=True)).to_be_visible()
    search_form.get_by_label("Search by").select_option("FCC ID")
    search_form.locator('input[name="query"]').fill("ACC-009")
    click(search_form, "Search")
    expect(frame.get_by_role("button", name="TT-009", exact=True)).to_have_count(0)
    search_form.get_by_label("Search by").select_option("Ticket Number")
    search_form.locator('input[name="query"]').fill("TT-009")
    click(search_form, "Search")
    click(frame, "Logical Instability · FTTH")
    ticket = frame.get_by_role("dialog")
    ticket.get_by_text("Item Logs", exact=True).click()
    expect(ticket.locator(".comments li")).to_have_count(1)
    ticket.get_by_label("Ticket Status").select_option("Open")
    note = "متابعة QA وهمية"
    ticket.get_by_label("Add Log Entry").fill(note)
    click(ticket, "Reset")
    expect(ticket.get_by_label("Add Log Entry")).to_have_value("")
    ticket.get_by_label("Ticket Status").select_option("Open")
    ticket.get_by_label("Add Log Entry").fill(note)
    click(ticket, "Update")
    if ticket.is_visible():
        click(ticket, "Close dialog")
    page.reload()
    frame.locator("#navigation").get_by_role("link", name="TTS", exact=True).click()
    click(frame, "Logical Instability · FTTH")
    ticket.get_by_text("Item Logs", exact=True).click()
    expect(ticket.get_by_label("Ticket Status")).to_have_value("Open")
    expect(ticket.get_by_text(note, exact=True)).to_have_count(1)
    click(ticket, "Close dialog")
    print("TTS: six search keys, mismatch, logs, reset, update and refresh", flush=True)
    for scenario in scenarios:
        click(page, "طلبات العملاء")
        page.locator("#filter").fill(scenario["title"])
        click(page.locator("#extras article").filter(has=page.get_by_role("heading", name=scenario["title"], exact=True)), "جرّب الأسئلة")
        expect(frame.get_by_role("heading", name=scenario["title"], exact=True)).to_be_visible()
        for index, step in enumerate(scenario["steps"]):
            answer = next(i for i, option in enumerate(step[1]) if option[1])
            frame.locator(f'input[name="answer"][value="{answer}"]').check()
            click(frame, "Finish scenario" if index == len(scenario["steps"]) - 1 else "Next step")
        expect(frame.locator(".score")).to_have_text(f"{len(scenario['steps'])} / {len(scenario['steps'])}")
        print("Decision scenario:", scenario["id"], flush=True)
    click(page, "شرح الأدوات والدليل")
    click(page.locator("#tools article").filter(has=page.get_by_role("heading", name="TTS", exact=True)), "افتح التدريب")
    expect(frame.get_by_role("heading", name="Trouble Ticket", exact=False).first).to_be_visible()
    frame.locator("#navigation").get_by_role("link", name="Training Mode", exact=True).click()
    expect(frame.locator(".study-header strong")).to_have_text("25 / 25")
    page.reload()
    frame.locator("#navigation").get_by_role("link", name="Training Mode", exact=True).click()
    expect(frame.locator(".study-header strong")).to_have_text("25 / 25")
    click(page, "طلبات العملاء")
    page.locator("#filter").fill("")
    requests = page.evaluate("window.FtthRequestCases")
    assert len(requests) == 43
    assert [int(request[0]) for request in requests] == [110 + i // 2 for i in range(42)] + [93]
    practice = page.locator("#request-detail")
    for i, request in enumerate(requests):
        button = page.locator(f'[data-practice="{i + 1}"]')
        button.click()
        click(practice, "افتح السجل التدريبي")
        expect(practice).to_contain_text(request[5])
        if i == 0:
            practice.get_by_role("radio", name=request[7], exact=True).check()
            click(practice, "اعتمد القرار")
            expect(practice.locator("#request-feedback")).to_contain_text("مش متوافق")
            page.reload()
            expect(button).to_have_text("كمّل التمرين")
            button.click()
        practice.get_by_role("radio", name=request[6], exact=True).check()
        click(practice, "اعتمد القرار")
        expect(practice).to_contain_text(request[9])
    expect(page.locator("#request-score")).to_have_text("43 / 43 مكتملة")
    page.reload()
    expect(page.locator("#request-score")).to_have_text("43 / 43 مكتملة")
    page.get_by_label("الموضوع", exact=True).select_option("الشحن والتجديد والباقات")
    expect(page.locator("#request-list article")).to_have_count(6)
    page.locator("#filter").fill("Failed")
    expect(page.locator("#request-list article")).to_have_count(1)
    click(page.locator("#request-list"), "راجع النتيجة")
    click(practice, "افتح صفحة المرجع")
    expect(page.locator("#pdf-page")).to_have_value("116")
    print("Guide requests: 43 decisions, search, subject filter, PDF reference, and progress after refresh", flush=True)

    click(page, "الأدوات الحرة")
    frame.locator("#navigation").get_by_role("link", name="Customer Lookup", exact=True).click()
    customer_search = frame.locator('[data-form="customers"]')
    customer_search.locator('input[name="query"]').fill("LAB-001")
    click(customer_search, "Search")
    frame.locator('button[data-select-customer="LAB-001"]').click()
    profile = frame.locator("#workspace")
    click(profile, "Loyalty")
    click(profile, "Point History")
    expect(profile).to_contain_text("LAB-LP-01")
    click(profile, "Redemption")
    expect(profile).to_contain_text("LAB-LP-02")
    click(profile, "Recharge")
    expect(profile).to_contain_text("PAY-001")
    click(profile, "Renewal")
    expect(profile).to_contain_text("Current training cycle")
    click(profile, "ASSIA Stability")
    expect(profile).to_contain_text("92%")
    print("Customer 360: point history, recharge, renewal and stability panels", flush=True)
    frame.locator("#navigation").get_by_role("link", name="Billing & Payments", exact=True).click()
    click(frame, "Account List")
    expect(frame.locator("#workspace")).to_contain_text("Billing Category")
    frame.locator("#workspace table button").filter(has_text="ACC-").click()
    expect(frame.get_by_role("button", name="Balance Info", exact=True)).to_have_attribute("aria-pressed", "true")
    click(frame, "Recharge Log")
    expect(frame.locator("#workspace")).to_contain_text("Recharge Result")
    expect(frame.locator("#workspace")).to_contain_text("PAY-001")
    frame.locator("#navigation").get_by_role("link", name="BSS Tree", exact=True).click()
    click(frame, "ADF Action TT")
    click(frame, "Data and voice down")
    expect(frame.locator("#workspace")).to_contain_text("Technical issue → FTTH → Data and voice down")
    click(frame, "Wrong card and port")
    expect(frame.locator("#workspace")).to_contain_text("Technical issue → FTTH → Wrong card and port")
    frame.locator("#navigation").get_by_role("link", name="Unified Home", exact=True).click()
    frame.get_by_role("link", name="Trouble Ticket", exact=True).click()
    expect(page.locator("#ops").get_by_role("heading", name="ADF")).to_be_visible()
    page.locator("#ops").get_by_label("City Code").fill("02")
    click(page.locator("#ops"), "Reset")
    expect(page.locator("#ops").get_by_label("City Code")).to_have_value("")
    print("Unified Home → ADF & reset; Billing Account List → Balance Info and Recharge Log", flush=True)
    # Visual regression smoke checks: desktop console screens and mobile queue.
    page.set_viewport_size({"width": 1440, "height": 900})
    click(page, "الأدوات الحرة")
    for title, key in (("Customer 360", "customer360"), ("CST360", "cst360"),
                       ("BSS", "bss"), ("TTS", "tts"), ("OM Tool", "om")):
        frame.locator("#navigation").get_by_role("link", name=title, exact=True).click()
        expect(frame.locator("#workspace").get_by_role("heading", name=title, exact=True).first).to_be_visible()
        assert frame.locator("html").evaluate("(el) => el.scrollWidth <= el.clientWidth + 1"), title
        if args.screenshot:
            page.screenshot(path=args.screenshot.with_name(args.screenshot.stem + "-" + key + ".png"))
    click(page, "طلبات العملاء")
    page.locator("#filter").fill("")
    page.get_by_label("الموضوع", exact=True).select_option("")
    assert page.locator("body").evaluate("(body) => body.scrollWidth") <= 1440
    if args.screenshot:
        page.screenshot(path=args.screenshot.with_name(args.screenshot.stem + "-requests-desktop.png"))
    print("Desktop console: Customer 360, CST360, BSS, TTS, OM and request queue rendered without page-level horizontal overflow", flush=True)
    page.set_viewport_size({"width": 390, "height": 844})
    assert page.locator("body").evaluate("(body) => body.scrollWidth") == 390
    assert not errors, errors
    if args.screenshot:
        page.screenshot(path=args.screenshot, full_page=True)
    browser.close()
    print("Verified:", args.url)
