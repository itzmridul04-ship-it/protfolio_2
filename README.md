# Mridul Portfolio – Netlify সেটআপ (সম্পূর্ণ ফ্রি)

ফোল্ডারে যা আছে:
- index.html, assets/ : সাইট নিজে (কোড বদলাতে হবে না)
- content/site.json : সাইটের সব লেখা ও লিংক (admin panel এটাই বদলায়)
- images/uploads/ : ছবি রাখার জায়গা
- admin/ : তোমার ব্যক্তিগত admin panel (yoursite.netlify.app/admin)

## ১. GitHub-এ রাখো
1. github.com-এ অ্যাকাউন্ট খোলো (ফ্রি), "New repository" দিয়ে একটি repo বানাও (যেমন: portfolio)।
2. "Add file → Upload files" থেকে এই ফোল্ডারের ভেতরের সব ফাইল ও ফোল্ডার আপলোড করো, তারপর Commit।

## ২. Netlify-তে চালু করো
1. netlify.com-এ GitHub দিয়ে সাইন আপ করো (ফ্রি)।
2. Add new site → Import an existing project → GitHub → তোমার repo বেছে নাও।
3. Build command ফাঁকা রাখো, Publish directory লেখো: .   (একটি ডট) → Deploy।
4. কিছুক্ষণ পর https://কিছু-নাম.netlify.app লিংকে সাইট চালু হবে।

## ৩. Admin-এ ঢোকার অনুমতি (একবারের কাজ)
1. GitHub → Settings → Developer settings → OAuth Apps → New OAuth App।
   - Homepage URL: তোমার netlify সাইটের লিংক
   - Authorization callback URL: https://api.netlify.com/auth/done
   তারপর Client ID আর Client Secret কপি করো।
2. Netlify → তোমার সাইট → Site configuration → Access control (বা Access & security) → OAuth → Install provider → GitHub → ID আর Secret বসাও।
   (মেনুর নাম একটু আলাদা হলে "OAuth" বা "authentication provider" খুঁজো।)
3. GitHub-এ admin/config.yml খুলে (পেন্সিল আইকন) দুটি জায়গা ঠিক করো:
   - repo: তোমার-ইউজারনেম/repo-নাম
   - site_url ও display_url: তোমার netlify লিংক
   তারপর Commit।

## ৪. ব্যবহার
- https://তোমার-সাইট.netlify.app/admin খোলো → Login with GitHub।
- এখানে লেখা, ছবি, article, লিংক বদলানো, লুকানো (Hide on site), মুছে ফেলা সব করা যায়।
- Publish চাপলে প্রায় ১ মিনিটে সাইট আপডেট হয়।
- শুধু ওই repo-তে লেখার অনুমতি আছে এমন GitHub অ্যাকাউন্টই ঢুকতে পারবে। GitHub-এ 2FA চালু রাখো।

## ছবি দেওয়ার নিয়ম
Profile photo বা project ছবি: admin-এ ছবির ঘরে "Choose an image" চাপো। বড় ছবি আপলোড করার আগে ১০০০px-এর মধ্যে ছোট করে নাও।
