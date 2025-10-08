import React from 'react';
import PricingFeature from './PricingFeature';

const PricingCard = ({ pricing }) => {
    const { description, features, name, price } = pricing;
    console.log(pricing);
    return (
        <div className='bg-amber-600 border rounded-2xl p-5'>
            <div>
                <h2 className='text-5xl'>{name}</h2>
                <h4 className='text-3xl'>{price}</h4>
            </div>
            <div className='bg-amber-400 p-5 rounded-2xl'>
                <p>{description}</p>
                {
                    features.map((feature, index) => <PricingFeature feature={feature} key={index}></PricingFeature>)
                }
            </div>
            <button class="btn w-full mt-3">Subscribe</button>

        </div>
    );
};

export default PricingCard;