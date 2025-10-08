import React, { use } from 'react';
import { Bar, BarChart, XAxis, YAxis } from 'recharts';

const MarksCharts = ({ marksPromise }) => {
    const markDataRes = use(marksPromise);
    const markData = markDataRes.data;
    console.log(markData);

    const marksChartData = markData.map(m => {
        const student = {
            id: m.id,
            name: m.name,
            physics: parseFloat(m.physics),
            chemistry: parseFloat(m.chemistry),
            math: parseFloat(m.math),

        }

        const average = (student.physics + student.chemistry + student.math) / 3;
        student.average = parseFloat(average.toFixed(2));


        return student
    })
    console.log(marksChartData);






    return (
        <div>
            <BarChart width={500} height={300} data={marksChartData}>
                <XAxis dataKey="name" />
                <YAxis />
                <Bar dataKey="average" fill="green" />

            </BarChart>
        </div>
    );
};

export default MarksCharts;