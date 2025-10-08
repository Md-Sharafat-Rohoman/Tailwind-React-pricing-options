import React from 'react';
import { CiCircleCheck } from 'react-icons/ci';

const PricingFeature = ({feature}) => {
    return (
        <div>
            <p className='flex gap-3 mt-2'><CiCircleCheck /> {feature}</p>
        </div>
    );
};

export default PricingFeature;