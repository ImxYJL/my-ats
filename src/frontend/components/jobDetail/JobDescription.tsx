import { Fragment } from "react";
import type { JobContentBlock } from "@/types/jobDetail";

interface TextBlockProps {
  title: string;
  content: string;
}

const TextBlock = ({ title, content }: TextBlockProps) => (
  <article>
    <h2 className="text-2xl font-bold mb-4 text-gray-900">{title}</h2>
    <p className="text-gray-600 text-base">{content}</p>
  </article>
);

interface ListBlockProps {
  title: string;
  items: string[];
}

const ListBlock = ({ title, items }: ListBlockProps) => (
  <article>
    <h2 className="text-2xl font-bold mb-4 text-gray-900">{title}</h2>
    <ul className="list-disc list-inside space-y-1 text-gray-600 text-base">
      {items.map((item, idx) => (
        <li key={idx}>{item}</li>
      ))}
    </ul>
  </article>
);

interface JobDescriptionProps {
  content: JobContentBlock[];
}

const JobDescription = ({ content }: JobDescriptionProps) => {
  return (
    <section className="-mx-6 mt-12 mb-12">
      <div className="space-y-6 px-6">
        {content.map((block, index) => {
          if (block.type === "text") {
            return (
              <TextBlock
                key={index}
                title={block.title}
                content={block.content}
              />
            );
          }
          if (block.type === "list") {
            return (
              <ListBlock key={index} title={block.title} items={block.items} />
            );
          }
          return <Fragment key={index} />;
        })}
      </div>
    </section>
  );
};

export default JobDescription;
