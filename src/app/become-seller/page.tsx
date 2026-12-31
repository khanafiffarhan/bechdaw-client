import { BecomeSeller } from '@/components/BecomeSeller';
import { Guard } from '@/components/Guard';
export default function Page() { return <div className="wrap py-10"><Guard roles={['user', 'seller']}><BecomeSeller /></Guard></div>; }
