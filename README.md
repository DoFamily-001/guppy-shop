# Guppies for sale website

The files live on GitHub. Cloudflare Pages puts them online for free. GitHub has its own hosting (GitHub Pages), but its rules don't allow sites that are mainly for selling things, so don't use that one.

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

## Add your daily video

1. Open the `videos` folder, choose **Add file > Upload files** and add the clip (MP4, under 25 MB). Use the original clip without added music.
2. In `fish.js`, find `VIDEOS`, copy the `{ ... },` part, paste it above, and change the date and `file` name.
3. Press **Commit changes**. The newest video plays at the top of the site.

If a clip will not play on some phones, set the iPhone to **Settings > Camera > Formats > Most Compatible** before filming.

For a Facebook video instead, leave `file` as `""` and put the video's address in `link`. It opens on Facebook.

## Put the site in your Facebook posts

Every guppy has its own link: your web address, then `#`, then its name in small letters with dashes. Example: `https://dofamily-guppies.pages.dev/#platinum-dumbo-koi-big-ear-red-tail`. Put that in the post so buyers land on the right fish and price.

## Add photos

1. Open the `photos` folder, choose **Add file > Upload files** and add your picture (JPG or PNG).
2. In `fish.js`, write its exact name in that guppy's `photo` line, such as `photo: "blue.jpg"`. Capital letters matter.

iPhone photos ending in `.HEIC` will not show in most browsers. Save them as JPG first.

If the page goes blank after an edit, a quote or comma is probably missing in `fish.js`. Open the file's **History** to see the last version that worked.
