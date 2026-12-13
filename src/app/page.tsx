'use client';

import { CodeTab } from '@/components/CodeTab/CodeTab';
import { ConfigTab } from '@/components/ConfigTab/ConfigTab';
import { ResultTab } from '@/components/ResultTab/ResultTab';
import { tabs } from '@/constants';
import { FormProvider } from '@/context/FormContext';
import { getNextTabIndex } from '@/utils';
import { FC, KeyboardEvent, useState } from 'react';
import { LuBraces, LuCodeXml, LuEye } from 'react-icons/lu';

type Tabs = (typeof tabs)[number];

const tabIcons = {
  config: <LuBraces aria-hidden="true" />,
  result: <LuEye aria-hidden="true" />,
  code: <LuCodeXml aria-hidden="true" />,
};

const Home: FC = () => {
  const [activeTab, setActiveTab] = useState<Tabs>('config');

  const handleKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    tab: Tabs
  ) => {
    const nextIndex = getNextTabIndex(
      event.key,
      tabs.indexOf(tab),
      tabs.length
    );

    if (nextIndex === undefined) {
      return;
    }

    event.preventDefault();
    document.getElementById(`tab-${tabs[nextIndex]}`)?.focus();
  };

  return (
    <main>
      <FormProvider>
        <div className="mb-6 w-fit border-b px-3 border-neutral-300 dark:border-neutral-700">
          <nav
            className="flex gap-8 max-sm:gap-5"
            role="tablist"
            aria-label="Form Generator Tabs"
            aria-orientation="horizontal"
          >
            {tabs.map((tab) => (
              <button
                key={tab}
                id={`tab-${tab}`}
                type="button"
                role="tab"
                aria-controls={`panel-${tab}`}
                aria-selected={activeTab === tab}
                tabIndex={activeTab === tab ? 0 : -1}
                onClick={() => setActiveTab(tab)}
                onKeyDown={(event) => handleKeyDown(event, tab)}
                className={`-mx-3 -mb-px flex items-center px-3 gap-2 pb-2.5 leading-7 capitalize bg-no-repeat bg-bottom bg-size-[100%_4px] transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-700 motion-reduce:transition-none dark:focus-visible:outline-green-400 ${
                  activeTab === tab
                    ? 'font-semibold text-xl text-green-700 bg-linear-to-r from-green-700 to-lime-500 dark:text-green-400'
                    : 'font-medium text-lg text-gray-600 hover:text-gray-950 dark:text-gray-400 dark:hover:text-white'
                }`}
              >
                {tabIcons[tab]}
                {tab}
              </button>
            ))}
          </nav>
        </div>

        <section className="mt-6">
          {activeTab === 'config' && <ConfigTab />}
          {activeTab === 'result' && <ResultTab />}
          {activeTab === 'code' && <CodeTab />}
        </section>
      </FormProvider>
    </main>
  );
};

export default Home;
