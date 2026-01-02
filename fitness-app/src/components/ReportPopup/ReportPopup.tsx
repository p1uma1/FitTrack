import React, { useEffect, useState } from 'react';
import { LineChart } from '@mui/x-charts/LineChart';
import './ReportPopup.css';
import CloseIcon from '@mui/icons-material/Close';

interface Report {
  type: string;
  unit: string;
  data: Array<{ date: string; value: number }>;
}

interface ReportPopupProps {
  report: Report;
  onClose: () => void;
}

const ReportPopup: React.FC<ReportPopupProps> = ({ report, onClose }) => {
  const color = '#ff3e3e'; // Using primary hex directly for JS consistency or var(--primary)
  const chartsParams = {
    height: 350,
  };
  const [dataS1, setDataS1] = useState<{
    data: number[];
    title: string;
    color: string;
    xAxis: {
      data: Date[];
      label: string;
      scaleType: string;
    };
  } | null>(null);

  const getDataForS1 = () => {
    if (!report || !report.data || report.data.length === 0) {
      return;
    }

    const dataForLineChart = report.data.map((item) => item.value);
    const dataForXAxis = report.data.map((item) => new Date(item.date));

    setDataS1({
      data: dataForLineChart,
      title: `${report.type} Intake`,
      color: color,
      xAxis: {
        data: dataForXAxis,
        label: 'Timeline',
        scaleType: 'time',
      },
    });
  };

  useEffect(() => {
    getDataForS1();
  }, [report]);

  return (
    <div className='report-popup'>
      <button className="close-button" onClick={() => {
        onClose();
      }}>
        <CloseIcon />
      </button>
      <div className='popup-content'>
        <div className="popup-header">
          <h2>{report.type} Report</h2>
          <p>Visualizing your recent activity and performance metrics</p>
        </div>

        <div className='s1'>
          {dataS1 && (
            <LineChart
              xAxis={[
                {
                  id: 'Timeline',
                  data: dataS1.xAxis.data,
                  scaleType: dataS1.xAxis.scaleType as "time",
                  // Removing explicit label to reduce clutter
                  valueFormatter: (date: Date) => date.toLocaleDateString(undefined, { day: 'numeric', month: 'short' }),
                },
              ]}
              series={[
                {
                  data: dataS1.data,
                  label: `${report.type} (${report.unit})`,
                  color: dataS1.color,
                  area: true, // Ading area for better viz
                },
              ]}
              {...chartsParams}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default ReportPopup;
