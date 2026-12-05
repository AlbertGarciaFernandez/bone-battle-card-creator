import Image from 'next/image';
export default function CreatorIntro() {
    return <section className="bb-intro" aria-labelledby="creator-title">
        <div className="bb-wrap bb-intro-grid">
            <div className="bb-intro-copy">
                <p className="bb-eyebrow">Your playable business card</p>
                <h1 id="creator-title">Request your<br /><span className="bb-accent">card.</span></h1>
                <p className="bb-muted max-w-md">Add your identity, photo and Bone Values to preview your card. Submit a request and an approved Bone Battle creator will create the final card for you.</p>
                <p className="mt-6 max-w-md border-l-2 border-[#00fb01] pl-3 text-sm font-bold text-neutral-300">Start below: choose a new card request or an update to an existing card.</p>
            </div>
            <div className="bb-deck" aria-hidden="true">
                <div className="bb-deck-light" />
                {['rear','middle','face'].map(layer => <Image key={layer} className={`bb-print bb-print-${layer}`} src="/brand/card-back.webp" alt="" width={500} height={746} sizes="(max-width: 639px) 140px, 210px" priority={layer === 'face'} />)}
                <span className="bb-deck-caption">Bone Battle Cards &nbsp; / &nbsp; Card back</span>
            </div>
        </div>
    </section>;
}
