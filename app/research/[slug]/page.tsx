import Article, { metadataFor, paramsFor, type Params } from '@/components/Article';

export const dynamicParams = false;
export const generateStaticParams = () => paramsFor('research');
export const generateMetadata = (props: Params) => metadataFor('research', props);

export default function Page(props: Params) {
  return <Article section="research" {...props} />;
}
