import Article, { metadataFor, paramsFor, type Params } from '@/components/Article';

export const dynamicParams = false;
export const generateStaticParams = () => paramsFor('blog');
export const generateMetadata = (props: Params) => metadataFor('blog', props);

export default function Page(props: Params) {
  return <Article section="blog" {...props} />;
}
