<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/readme/logo-dark.svg">
  <img src="assets/readme/logo-light.svg" width="96" height="96" alt="Bombyx logo">
</picture>

<h1>bombyx.network</h1>

**Source of the Bombyx website.**

[![Website](https://img.shields.io/badge/site-bombyx.network-000000.svg)](https://bombyx.network) [![Next.js](https://img.shields.io/badge/next.js-16-000000.svg)](web/package.json) [![License: Apache-2.0](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)

[**bombyx.network**](https://bombyx.network) · [Docs](https://docs.bombyx.network) · [Whitepaper](https://bombyx.network/whitepaper)

</div>

## Get started

<table>
<tr><th width="50%">Develop</th><th width="50%">Build</th></tr>
<tr><td valign="top">

```sh
cd web
npm ci
npm run dev
```

</td><td valign="top">

```sh
npm run typecheck
npm run build
npm start
```

</td></tr>
</table>

Built with Next.js, TypeScript and Tailwind CSS. The scene is drawn with Canvas 2D, and all text and links stay in the DOM.

## License

Licensed under the [Apache License 2.0](LICENSE).
