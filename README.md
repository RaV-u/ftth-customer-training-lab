# FTTH Customer Training Lab

[افتح معمل التدريب](https://rav-u.github.io/ftth-customer-training-lab/)

معمل مستقل للتدرب على طلبات عملاء FTTH ببيانات وهمية. افتح **طلبات العملاء** لبدء واحدة من 16 مكالمة تنفيذ يدوي أو 25 سيناريو بالاختيارات. تحت «تمارين طلبات العملاء من الدليل» هتلاقي 43 تمرينًا بتفتح فيهم السجل، تختار القرار، وترجع لرقم الصفحة. تقدر تفتح خطوات الحل تحت كل طلب. المعمل يحفظ آخر مكالمة والتقدم على نفس المتصفح، والأدوات الحرة لها سجلات تدريب منفصلة.

- **معمل المكالمة** يعرض حقول البحث والتشخيص والبلاغ في سياق الطلب، ثم يقيم الإجراء.
- **الأدوات الحرة** تشمل Customer 360 وCST360 وBSS وTTS وOM وASSIA وHDM وADF وBilling.
- **شرح الأدوات والدليل** يتيح استعراض PDF وتسجيلات خاصة من الجهاز. النصوص والدروس ومراجع الشاشات ملخصات تدريبية. تظهر وجهات الشاشات غير المثبتة كمراجع بحاجة إلى مراجعة.
- **Source Library** داخل الأدوات الحرة يفصل المستندات المحلية عن ملفات المشروع. المستودع يحتوي كود المعمل وبياناته التجريبية.

## Development

Serve the repository folder with `python -m http.server` or open `index.html` directly. The app uses relative paths and requires no build step. Browser storage is scoped to the current origin or browser file policy.

Run the browser acceptance checks with Python and Playwright. Install Chromium through Playwright, or pass `--browser-executable` with an existing Chromium path.

```sh
python -m pip install playwright
python -m playwright install chromium
python tests/acceptance.py
python tests/acceptance.py --url http://localhost:8000/
```
