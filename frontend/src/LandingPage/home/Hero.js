import React from 'react'
function Hero() {
    return (
        <div className='container mb-5'>
            <div className='row text-center'>
                <img src='media/images/homeHero.png' alt='CTA image not showing' className='mb-5'/>
                <h1 className='mb-3'>Invest in everything</h1>
                <p className='mb-3 fs-4'>Online platform to invest in stocks, IPOs, derivatives, mutual funds, ETFs, bonds, and more.</p>
                <button type="button" style={{width:"50%",margin:"0 auto"}} className='p-2 btn btn-primary'>Sign up for free</button>
            </div>
        </div>
    );
}

export default Hero;