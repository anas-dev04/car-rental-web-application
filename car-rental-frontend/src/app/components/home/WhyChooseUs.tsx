import { Shield, DollarSign, Clock, Headphones } from "lucide-react";
import * as Accordion from "@radix-ui/react-accordion";
import { ChevronDown } from "lucide-react";
import { useLanguage } from "../../contexts/LanguageContext";
import translations from "../../i18n/translations";
import type { Language } from "../../contexts/LanguageContext";

const ICONS = [Shield, DollarSign, Clock, Headphones];

export default function WhyChooseUs() {
  const { t, language } = useLanguage();
  const items = translations.why.items;
  const lang = language as Language;

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">{t("why", "title")}</h2>
          <p className="text-xl text-gray-600">{t("why", "subtitle")}</p>
        </div>

        <Accordion.Root type="single" collapsible className="space-y-4">
          {items.map((item, index) => {
            const Icon = ICONS[index];
            return (
              <Accordion.Item
                key={index}
                value={`item-${index}`}
                className="bg-gray-50 rounded-xl overflow-hidden border border-gray-200"
              >
                <Accordion.Header>
                  <Accordion.Trigger className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-100 transition-colors group">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center">
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <div className="text-left">
                        <h3 className="text-lg font-semibold text-gray-900">{item.title[lang]}</h3>
                        <p className="text-sm text-gray-600">{item.description[lang]}</p>
                      </div>
                    </div>
                    <ChevronDown className="w-5 h-5 text-gray-500 transition-transform group-data-[state=open]:rotate-180" />
                  </Accordion.Trigger>
                </Accordion.Header>
                <Accordion.Content className="px-6 py-4 bg-white">
                  <p className="text-gray-700 pl-16">{item.details[lang]}</p>
                </Accordion.Content>
              </Accordion.Item>
            );
          })}
        </Accordion.Root>
      </div>
    </section>
  );
}
