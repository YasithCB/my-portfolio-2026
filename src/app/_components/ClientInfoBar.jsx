'use client';

import dynamic from 'next/dynamic';

const InfoBar = dynamic(() => import('@layouts/info-bar/Index'), {
    ssr: false,
});

export default function ClientInfoBar(props) {
    return <InfoBar {...props} />;
}