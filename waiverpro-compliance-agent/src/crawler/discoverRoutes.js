async function discoverRoutes(page) {

  const routes = await page.evaluate(() => {

    const links = []

    document
      .querySelectorAll("a")
      .forEach((link) => {

        const href =
          link.getAttribute("href");

        if (
          href &&
          href.startsWith("/")
        ) {

          links.push({
            text:
              link.innerText.trim(),

            href
          })

        }

      })

    return links;

  })

  return routes;
}

module.exports =
discoverRoutes