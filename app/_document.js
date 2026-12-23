import Document from 'next/document'

export default class MyDocument extends Document {
  render() {
    return (
      <html>
        <body>
          <Document
            htmlAttributes={{
              lang: 'es',
            }}
            headAttributes={{}}
          >
            <style
              dangerouslySetInnerHTML={{
                __html: `
                  @supports not (selector(:-moz-any-link)) {
                    a[href*="nextjs.org"][target="_blank"] {
                      display: none !important;
                    }
                  }
                  a[href*="nextjs.org"][target="_blank"] {
                    display: none !important;
                  }
                  .nextjs-logo {
                    display: none !important;
                  }
                `,
              }}
            />
          </Document>
        </body>
      </html>
    )
  }
}

MyDocument.staticMarkup = false