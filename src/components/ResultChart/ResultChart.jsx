import React from 'react';
import { Line, LineChart, XAxis, YAxis } from 'recharts';


const resultData = [
    {
        "id": 1,
        "name": "Amina Rahman",
        "physics": 85,
        "chemistry": 88,
        "math": 90,
        "average": 87.67
    },
    {
        "id": 2,
        "name": "Rafiul Islam",
        "physics": 78,
        "chemistry": 74,
        "math": 80,
        "average": 77.33
    },
    {
        "id": 3,
        "name": "Nusrat Jahan",
        "physics": 92,
        "chemistry": 95,
        "math": 89,
        "average": 92.00
    },
    {
        "id": 4,
        "name": "Sakib Hossain",
        "physics": 69,
        "chemistry": 72,
        "math": 65,
        "average": 68.67
    },
    {
        "id": 5,
        "name": "Tanjila Akter",
        "physics": 84,
        "chemistry": 79,
        "math": 88,
        "average": 83.67
    },
    {
        "id": 6,
        "name": "Imran Khan",
        "physics": 76,
        "chemistry": 70,
        "math": 75,
        "average": 73.67
    },
    {
        "id": 7,
        "name": "Mahin Chowdhury",
        "physics": 95,
        "chemistry": 93,
        "math": 97,
        "average": 95.00
    },
    {
        "id": 8,
        "name": "Sadia Ahmed",
        "physics": 89,
        "chemistry": 90,
        "math": 85,
        "average": 88.00
    },
    {
        "id": 9,
        "name": "Fahim Rahman",
        "physics": 66,
        "chemistry": 70,
        "math": 68,
        "average": 68.00
    },
    {
        "id": 10,
        "name": "Nabila Sultana",
        "physics": 80,
        "chemistry": 77,
        "math": 82,
        "average": 79.67
    }
]





const ResultChart = () => {
    return ( 
        <div>
            <LineChart width={500} height={300} data={resultData}>
                <Line dataKey='math' stroke='green' />
                <Line dataKey='physics' stroke='blue' />
                <Line dataKey='chemistry' stroke='red' />
                <XAxis dataKey={'name'}></XAxis>
                <YAxis dataKey={'average'}></YAxis>
            </LineChart>
        </div>
    );
};

export default ResultChart;