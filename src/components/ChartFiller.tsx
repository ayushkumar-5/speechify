import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar, Line } from 'react-chartjs-2';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend
);

interface FillerWordsData {
  word: string;
  count: number;
}

interface SpeakingSpeedData {
  time: string;
  wordsPerMinute: number;
}

interface PauseFrequencyData {
  duration: string;
  frequency: number;
}

interface ChartsProps {
  fillerWords: FillerWordsData[];
  speakingSpeed: SpeakingSpeedData[];
  pauseFrequency: PauseFrequencyData[];
}

export function AnalysisCharts({ fillerWords, speakingSpeed, pauseFrequency }: ChartsProps) {
  const fillerWordsData = {
    labels: fillerWords.map(item => item.word),
    datasets: [
      {
        label: 'Filler Words Count',
        data: fillerWords.map(item => item.count),
        backgroundColor: 'hsl(173, 58%, 39%)',
        borderColor: 'hsl(173, 58%, 39%)',
        borderWidth: 1,
      },
    ],
  };

  const speakingSpeedData = {
    labels: speakingSpeed.map(item => item.time),
    datasets: [
      {
        label: 'Words per Minute',
        data: speakingSpeed.map(item => item.wordsPerMinute),
        borderColor: 'hsl(173, 58%, 39%)',
        backgroundColor: 'hsl(173, 58%, 39%, 0.1)',
        tension: 0.1,
      },
    ],
  };

  const pauseFrequencyData = {
    labels: pauseFrequency.map(item => item.duration),
    datasets: [
      {
        label: 'Pause Frequency',
        data: pauseFrequency.map(item => item.frequency),
        backgroundColor: 'hsl(173, 58%, 39%)',
        borderColor: 'hsl(173, 58%, 39%)',
        borderWidth: 1,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top' as const,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
      },
    },
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Filler Words Usage</CardTitle>
        </CardHeader>
        <CardContent>
          <Bar data={fillerWordsData} options={chartOptions} />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Speaking Speed Over Time</CardTitle>
        </CardHeader>
        <CardContent>
          <Line data={speakingSpeedData} options={chartOptions} />
        </CardContent>
      </Card>

      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle>Pause Frequency Distribution</CardTitle>
        </CardHeader>
        <CardContent>
          <Bar data={pauseFrequencyData} options={chartOptions} />
        </CardContent>
      </Card>
    </div>
  );
}