# Plouphy · GitHub Pages

Developed by Maktoom

This is the full website, including the animated landing page, all seven heroes, the browser game, artwork, music and English and Arabic text. Both Android download buttons use GitHub Releases. The APK is distributed separately.

## First upload

1. Extract the ZIP. Open the folder containing `index.html`, `favicon.svg`, `game`, `journey` and `explore`.
2. Create a public GitHub repository, for example `plouphy`. Upload the contents together, keeping the folders intact. Make sure `index.html` appears at the repository root. Commit the files on `main`.
3. In the same repository, open **Releases** and create a new release. For the current Android build, use tag `v0.8.1`. Rename a copy of the signed APK to exactly `Plouphy.apk` and attach it as a release asset. Check the capital P and avoid a double file extension. Set it as the latest regular release and publish it.
4. In **Settings → Pages**, select **Deploy from a branch**, then **main** and **/(root)**. Save and use **Visit site** when deployment finishes.
5. Test both **Download APK** buttons on your published site. If a download gives a 404, check that the latest release is public and contains the named APK. A draft or a pre-release will not work as the latest regular release.

## Future updates

Create a new release with a new tag and attach the updated signed APK under the same filename, `Plouphy.apk`. Set it as the latest release and publish. Both download buttons will use it. Updating the Android download leaves the browser game and already installed apps unchanged.

For a standard GitHub Pages address, the homepage detects the repository from the URL. For a custom domain or a separate releases repository, edit the `releaseRepository` setting near the end of the root `index.html` once. Enter the actual owner and repository in the form `"OWNER/REPOSITORY"`. A local preview offers a link to the existing public Plouphy website.

## Game and saves

Singleplayer runs in the browser and stores worlds locally for that site. Your previous saves belong to the address and browser you used to create them. **Host room** and **Join room** open the [existing online game](https://plouphy.tuftedocean64.chatgpt.site/), which runs the multiplayer server separately.

[GitHub Pages setup](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) · [GitHub Releases](https://docs.github.com/en/repositories/releasing-projects-on-github/managing-releases-in-a-repository)

## خطوات النشر بالعربية

1. فك الضغط وارفع جميع الملفات والمجلدات إلى مستودع عام على GitHub. تأكد من وجود ملف `index.html` مباشرة في جذر المستودع.
2. افتح **Releases** في المستودع نفسه، وأنشئ إصدارًا جديدًا برقم مثل `v0.8.1`. غيّر اسم نسخة من ملف اللعبة الموقّع إلى `Plouphy.apk` بحرف P كبير وارفعه كاملًا كمرفق للإصدار. اختر **Set as latest release** ثم **Publish release**.
3. افتح **Settings → Pages** واختر **Deploy from a branch** ثم **main** و **/(root)** واضغط **Save**. بعد النشر اضغط **Visit site** واختبر زري التحميل.
4. عند تحديث اللعبة أنشئ إصدارًا جديدًا برقم جديد وارفع ملف أندرويد بالاسم نفسه. لا تحتاج إلى تقسيمه أو تعديل الموقع. إذا كنت تستخدم نطاقًا خاصًا، اكتب اسم المستخدم واسم المستودع في خانة `releaseRepository` بملف `index.html` كما في المثال أعلاه.

تعمل اللعبة الفردية على موقعك وتحفظ التقدم في المتصفح. يعتمد اللعب الجماعي على خادم بلوفي الحالي.
