import React, { useState, useEffect } from 'react';
import { Bar, Pie } from 'react-chartjs-2';
import api from '../../services/api';
import { useOutletContext } from 'react-router-dom';

const Statistik = () => {
    // Basic implementation for Statistik page based on design
    return (
        <div className="space-y-6">
            <div className="admin-chart-card">
                 <h2>Statistik (Mockup Content)</h2>
                 <p className="text-gray-500">Integrasi ChartJS detail akan masuk di sini.</p>
            </div>
        </div>
    );
};

export default Statistik;
