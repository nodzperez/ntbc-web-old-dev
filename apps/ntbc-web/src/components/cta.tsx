import { Button } from './ui/button';
import Link from 'next/link';

export const CTA = ({ title, subtitle, content, link }: { title: string; subtitle: string; content: string; link: { text: string; href: string } }) => {
    return (
        <div className="flex flex-col gap-9">
            <h1 className="text-[2.5rem] font-semibold leading-11">
                {title}
            </h1>
            <div className='flex flex-col gap-9'>
                <h2>{subtitle}</h2>
                <p>{content}</p>
                <Button asChild>
                    <Link href={link.href} >
                        {link.text}
                    </Link>
                </Button>
            </div>
        </div>
    )
}
