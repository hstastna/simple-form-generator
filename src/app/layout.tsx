import { FC, ReactNode } from 'react';
import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import Image from 'next/image';
import { FaGithub, FaLinkedin } from 'react-icons/fa6';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Simple Form Generator',
  description: 'Generate forms based on JSON configuration',
};

export const viewport: Viewport = {
  initialScale: 1,
  themeColor: '#22c55e',
  width: 'device-width',
};

type RootLayoutProps = {
  children: ReactNode;
};

const RootLayout: FC<RootLayoutProps> = ({ children }) => {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="container mx-auto px-4 py-10 max-w-240" tabIndex={-1}>
          <header
            className="
              relative mb-10 flex flex-col gap-6
              md:flex-row md:items-center md:justify-between md:gap-8
              md:before:absolute md:before:top-0 md:before:right-3
              md:before:h-56 md:before:w-56
              md:before:rounded-md
              md:before:bg-gray-300 dark:md:before:bg-neutral-800
              md:before:rotate-3
            "
          >
            <div className="md:flex md:flex-col lg:flex-row lg:flex-wrap lg:items-center lg:gap-x-3">
              <h1
                className="
                  mr-3 inline md:mr-0
                  text-4xl font-bold text-transparent
                  bg-linear-to-r bg-clip-text
                  from-green-700 via-green-400 to-lime-600
                  dark:via-none dark:from-green-400 dark:to-lime-500
                "
              >
                Simple Form Generator
              </h1>
              <div className="inline-flex items-center gap-3 md:order-1 md:mt-6 lg:order-none lg:mt-0">
                <a
                  href="https://github.com/hstastna/simple-form-generator"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub repository (opens in a new tab)"
                  className="
                    hover:text-green-600 dark:hover:text-[#00ff00]
                    focus-visible:outline-2 focus-visible:outline-offset-2
                    focus-visible:outline-green-700
                    dark:focus-visible:outline-green-400
                    transition-colors motion-reduce:transition-none
                  "
                >
                  <FaGithub aria-hidden="true" className="h-6 w-6" />
                </a>
                <a
                  href="https://www.linkedin.com/in/hstastna/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile (opens in a new tab)"
                  className="
                    hover:text-green-600 dark:hover:text-[#00ff00]
                    focus-visible:outline-2 focus-visible:outline-offset-2
                    focus-visible:outline-green-700
                    dark:focus-visible:outline-green-400
                    transition-colors motion-reduce:transition-none
                  "
                >
                  <FaLinkedin aria-hidden="true" className="h-6 w-6" />
                </a>
              </div>

              <p
                className="
                  lg:order-1 lg:basis-full
                  text-lg text-pretty text-gray-600 dark:text-gray-400
                "
              >
                Build forms from JSON configuration for your React project!
              </p>
            </div>

            <Image
              src="/fox-image.png"
              alt="Fox mascot for the form generator"
              className="
                h-auto w-full min-[400px]:max-w-56
                md:mr-3 md:-mb-25 md:w-56 md:self-start
                rounded-md ring-1 ring-neutral-200 dark:ring-neutral-800
                md:-rotate-7 md:hover:rotate-3 dark:brightness-75
                transition-transform duration-500 motion-reduce:transition-none
                ease-[cubic-bezier(0.34,1.56,0.64,1)]
              "
              width={640}
              height={640}
              sizes="(max-width: 399px) 100vw, 224px"
              priority
            />
          </header>

          {children}
        </div>
      </body>
    </html>
  );
};

export default RootLayout;
