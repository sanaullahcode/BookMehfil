BOOKMEHFIL | Luxury Weddings & Events
Windows aur free hosting guide - Roman Urdu

1. LOCAL DEMO
ZIP ko right click > Extract All karein. Folder mein START_WINDOWS.bat aur public saath hon.
https://nodejs.org/en/download se Node.js 24 LTS Windows installer install karein.
Nayi CMD mein node -v se version check karein. npm install ki zaroorat nahi.
START_WINDOWS.bat double click karein. CMD khuli rakhein. Agar browser na khule:
http://127.0.0.1:8787
Ya folder ki address bar mein cmd likh kar Enter karein aur node local.mjs chalayein.
SQLite experimental warning aaye aur URL nazar aaye to app chal rahi hai.
Port busy ho to pehli CMD mein Ctrl+C karein. index.html seedha na kholein.
Server band karne ke liye Ctrl+C. Dobara wahi launcher chalayein.

2. ADMIN AUR CLIENT
Pehli run par private/admin-key.txt banegi. Notepad mein khol kar poori key copy karein.
Website ke neeche Admin login par click karein. Key paste karein. Dashboard > Admin.
Admin logout footer mein hai. Key kisi ko na bhejein. Local key gum ho to server band
karke sirf admin-key.txt rename karein aur restart karein. Database ko na hatayein.
Plan Your Event > form > Prepare event brief > name aur phone > Submit booking request.
Dashboard > Bookings mein Pending check karein. Admin se Confirm ya Decline karein.
WhatsApp alag option hai. WhatsApp mein Send khud dabana hota hai.
Dashboard mein guests aur invites ke liye international phone number 923... use karein.
Admin ko bookings aur browser visits dikhte hain. Personal lists client ki apni hain.
Client access isi browser profile aur website address ke local storage se linked hai.
Cookies/site data clear karne ya device badalne par purani lists ka access nahi milega.
Shared computer par personal data na daalein. Login recovery ya payments included nahi.
Local data private/bookmehfil.sqlite mein hai. Backup server band karke private folder
ki secure copy se banayein. Online D1 aur local SQLite alag hain. Dono fresh shuru hote hain.

3. ONLINE DEPLOYMENT - CLOUDFLARE WORKERS + D1 FREE PLAN
https://dash.cloudflare.com par apna account banayein. Workers & Pages mein
workers.dev subdomain set karein agar prompt aaye. Free plan ki usage limits hoti hain.
Internet aur Node 24 chahiye. Isi extracted folder mein CMD kholein.
Commands aik aik karke chalayein. npx install pooche to y likhein.

npx wrangler@4 login
pushd "%TEMP%"
npx wrangler@4 d1 create bookmehfil-db
popd

Browser mein Allow karein. Output ka database_id UUID copy karein.
notepad wrangler.jsonc
PASTE_DATABASE_ID_HERE ki jagah UUID paste karein. Quotes rehne dein. Save karein.
Agar account mein bookmehfil naam ka Worker pehle se hai to name ko unique karein.
Naya database hi use karein. Neeche schema command sirf pehli setup par chalayein.

npx wrangler@4 d1 execute bookmehfil-db --remote --file=./schema.sql
npx wrangler@4 deploy

Deployment ke baad online admin ke liye ALAG secret banayein:
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"

Output ko password manager mein save karein. Ab next command chalayein:
npx wrangler@4 secret put ADMIN_KEY

Prompt par nayi key paste karein. Deploy output mein https://...workers.dev link
customer ko bhejein. Sirf online key online Admin login mein use karein.
Admin key set hone tak admin access disabled hai. Client access deploy se public hai.
Test karne ke liye incognito mein dummy booking bhejein. Normal browser mein admin
login se confirm karein. Incognito mein Dashboard dobara khol kar verify karein.
Changes ke baad sirf npx wrangler@4 deploy dobara chalayein. Schema repeat na karein.
Free usage dashboard check karein. Custom domain alag khareedna par sakta hai.
Docs https://developers.cloudflare.com/d1/cli-commands/
https://developers.cloudflare.com/workers/platform/pricing/
https://developers.cloudflare.com/d1/platform/pricing/

4. CLIENT HANDOVER
Original clean ZIP share karein. Apni private directory ya Wrangler credentials share na karein.
Buyer apne account se deploy kare. public/index.html mein Sana Ullah aur 03465259049
aur 923465259049 replace karein. public/studio.js mein dashboard aur style matching hai.
public/hero.webp aur p0.webp se p23.webp tak photos same filenames se replace kar sakte hain.
AI style matcher local examples par chalta hai. Photos illustrative hain.
Sale se pehle real client data ke liye privacy terms, access recovery, spam controls,
database backups aur mobile testing ka bandobast karein.
