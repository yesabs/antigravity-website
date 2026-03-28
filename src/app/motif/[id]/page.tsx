import MotifView from '@/components/MotifView';

type Props = { params: Promise<{ id: string }> };

export default async function Page({ params }: Props) {
  const { id } = await params;
  return <MotifView id={id} />;
}
