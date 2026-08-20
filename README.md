# Harry White Creativity

A responsive TanStack Start portfolio site for Harry White Creativity.

## Included updates

- Responsive desktop and mobile layouts
- Mobile header menu with open/close controls, all navigation links, and Contact us
- Lion logo used as the site favicon
- Gallery with See more / Show less behavior
- Back to home controls on every inner page
- Professional Admissions page with an application form
- Contact, admission, and newsletter forms wired to Web3Forms

## Email delivery

The forms send contact messages, admissions applications, and newsletter subscriptions through Web3Forms. Set the access key as a server-side environment variable named `WEB3FORMS_ACCESS_KEY`; never place it in client-side code or commit it to the project. The Web3Forms account associated with the key controls the destination inbox.

## Run locally

```sh
npm install
npm run dev
```

## Build

```sh
npm run build
```
