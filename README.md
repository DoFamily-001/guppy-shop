# Guppies for sale website

The files live on GitHub. Cloudflare Pages puts them online for free. GitHub has its own hosting (GitHub Pages), but its rules don't allow sites that are mainly for selling things, so don't use that one.

## Before it goes online

Open `fish.js`. Put in your real guppies, prices, stock and contact details, then change `sample: true` to `sample: false`.

## Put it online (once)

1. Sign up at github.com and create a new repository, such as `guppy-shop`.
2. Choose **Add file > Upload files**. Drag in everything from inside this folder, including the `fonts` and `photos` folders, then press **Commit changes**.
3. Sign up at cloudflare.com (the free plan is enough).
4. In Cloudflare, create a **Pages** project, connect it to GitHub and pick your repository. Leave the build command empty and use `/` as the output folder.
5. Deploy. Cloudflare gives you a web address ending in `pages.dev`. The project name you choose becomes part of that address.

Cloudflare sometimes moves its menus, so the buttons may be named slightly differently.

## Change guppies, prices or stock

1. Open `fish.js` in your repository and press the pencil icon.
2. Change the words between the quotes. Copy a guppy block to add one, delete a block to remove one.
3. When something sells out, set its `stock` to `0`.
4. Press **Commit changes**. The site updates by itself in a few minutes.

## Add your daily Facebook video

1. On Facebook, set the post to **Public**. Open the video and copy its full address, such as `https://www.facebook.com/yourname/videos/123456789`. Short share links may not play on the site.
2. In `fish.js`, find `VIDEOS`. Copy the top line, paste it above, and change the date, guppy name and link.
3. Press **Commit changes**.

**To skip this step:** if you have a public Facebook *Page*, put its address in `facebookPage`. Your newest posts then show on the site by themselves. This does not work with a normal profile or a group.

## Put the site in your Facebook posts

Every guppy has its own link: your web address, then `#`, then its name in small letters with dashes. Example: `https://YOUR-ADDRESS.pages.dev/#blue-moscow`. Put that in the post so buyers land on the right fish and price.

To show a picture when the site is shared, open `index.html` once and replace `YOUR-ADDRESS` near the top with your real address.

## Add photos

1. Open the `photos` folder, choose **Add file > Upload files** and add your picture (JPG or PNG).
2. In `fish.js`, write its exact name in that guppy's `photo` line, such as `photo: "blue.jpg"`. Capital letters matter.

iPhone photos ending in `.HEIC` will not show in most browsers. Save them as JPG first.

If the page goes blank after an edit, a quote or comma is probably missing in `fish.js`. Open the file's **History** to see the last version that worked.
