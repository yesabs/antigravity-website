import MotifView from '@/components/MotifView';
import { motion } from 'framer-motion';

type Props = { params: Promise<{ id: string }> };

export default async function Page({ params }: Props) {
  const { id } = await params;
  return (
    <div className='fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-8'>
      <MotifView id={id} isOverlay />
    </div>
  );
}
