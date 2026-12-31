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

## Change the shipping policy

It is the `policy` part of `fish.js`. If you change what happens when a fish arrives dead, also change the answer in `questions` and the `postNote` line, so they all say the same thing.

## Change the fish of the week

It is the `WEEK` part of `fish.js`.

1. Look at your Messenger orders from the last week and see which guppy sold or was asked about most.
2. Put its name in `guppy`, exactly as it is in the `FISH` list.
3. Give it a `petName`, write why you picked it, and change the `care` tips to suit that kind of guppy.
4. Upload any extra clips to the `videos` folder and add them to `videos`.

## Change the products you recommend

It is the `PRODUCTS` part of `fish.js`. Add your own brand to any item with `pick: "..."`, and a web address with `link: "https://..."`.

## Change what buyers get

It is the `BENEFITS` part of `fish.js`. Copy a block to add another benefit.

## Change the DoFamily Story

It is the `STORY` part of `fish.js`. Upload a photo to the `photos` folder and put its name in `photo`. Each line in `text` is a paragraph, and `why` holds the "Why we stand out" points.

## Turn on the email sign-up box

1. Make a free account at kit.com. Use the shop's own email.
2. In Kit, create a form of the **inline** kind. Its number is in the web address while you edit it.
3. In `fish.js`, put that number in `kitForm`, such as `kitForm: "1234567"`, and press **Commit changes**.
4. Sign up with your own email to check that it arrives in Kit.

You write and send the emails in Kit. It adds the unsubscribe link for you. Only email people who signed up.

## Add a care post

1. Upload the picture to the `photos` folder. Square pictures fit best.
2. In `fish.js`, find `POSTS`. Copy a block, paste it at the top of the list, and change the picture name, title, date and caption.
3. Press **Commit changes**.

The three posts at the top of the list show on the main page. **See more posts** opens `posts.html`, which shows all of them. You never need to edit `posts.html`, `story.html`, `products.html`, `shipping.html` or `game.html`. All their words come from `fish.js`.

## Change where you ship

Edit the `noPost` list in `fish.js`. Also change the `notice` line, the "Do you post fish?" answer and the first part of `policy`, so they all match.

## Add your daily video

1. Open the `videos` folder, choose **Add file > Upload files** and add the clip (MP4, under 25 MB). Use the original clip without added music.
2. Open `fish.js` and press the pencil icon.
   - **To play it at the top:** copy a line in `TOP_VIDEOS`, paste it below, and change the `file` name. Around four to six videos is plenty.
   - **To show it under Latest videos:** follow the example line above `VIDEOS`.
3. Press **Commit changes**.

If a clip will not play on some phones, set the iPhone to **Settings > Camera > Formats > Most Compatible** before filming.

## Put the site in your Facebook posts

Every guppy has its own link: your web address, then `#`, then its name in small letters with dashes. Example: `https://dofamily-guppies.pages.dev/#platinum-dumbo-koi-big-ear-red-tail`. Put that in the post so buyers land on the right fish and price.

## Add a video that plays on a guppy's photo

Upload a short clip (about 10 seconds, MP4) to the `videos` folder and write its name in that guppy's `video` line, such as `video: "5b.mp4"`. It plays when someone points at the photo, or taps it on a phone.

## Add photos

1. Open the `photos` folder, choose **Add file > Upload files** and add your picture (JPG or PNG).
2. In `fish.js`, write its exact name in that guppy's `photo` line, such as `photo: "blue.jpg"`. Capital letters matter.

iPhone photos ending in `.HEIC` will not show in most browsers. Save them as JPG first.

If the page goes blank after an edit, a quote or comma is probably missing in `fish.js`. Open the file's **History** to see the last version that worked.
