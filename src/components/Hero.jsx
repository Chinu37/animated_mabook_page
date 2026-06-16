const Hero = () => {
    return (
        <section id="hero">
            <div>
                <h1>MacBook Pro</h1>
                <img src="/title.png" alt="MacBook Title" />
            </div>
            <video src="/videos/hero.mp4" autoPlay muted playInline />
            <button type="button" aria-label="Buy MacBook Pro">Buy</button>
            <p>From Rs120,000/-</p>
        </section>
    )
}
export default Hero
