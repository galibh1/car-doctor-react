import {
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "react-router";

export default function Root() {
  return (
    <html lang="en">
      <head>
        <Meta />
        <Links />

        {/* Tailwind CDN – instant styling */}
        <script src="https://cdn.tailwindcss.com"></script>

        {/* Custom brand color (matches Figma) */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              tailwind.config = {
                theme: {
                  extend: {
                    colors: {
                      brand: '#FF3811'
                    }
                  }
                }
              }
            `,
          }}
        />
      </head>

      <body className="bg-white text-gray-900">
        <Outlet />
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}
