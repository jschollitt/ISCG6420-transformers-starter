/* eslint-disable no-unused-vars */
import { useState, useEffect, useRef } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import SentimentWorker from '../services/worker.js?worker';
import FeedbackCard from './FeedbackCard';

const API_URL = '/api/feedback'; 


export default function EventSentimentAnalyzer() {

    const worker = useRef(null); // holds the Web Worker
    const pending = useRef(0);    // tracks how many results we're still waiting for

    const [status, setStatus] = useState('idle'); // 'idle' | 'loading' | 'ready'
    const [progress, setProgress] = useState(0);
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [results, setResults] = useState([]);

    // Create the worker once when the component first mounts
    useEffect(() => {

    }, []);

    /**
     * Request the worker loads the sentiment model
     */
    function loadModel() {

    }

    /**
     * Fetch data from the backend and pass to the worker to perform sentiment analysis
     */
    async function fetchAndAnalyze() {

    }

    return (
        <div className="container py-4" style={{ maxWidth: '680px' }}>
            <h2 className="mb-1">Experience Feedback Sentiment</h2>
            <p className="text-muted mb-4">
                Powered by Transformers.js. The AI model runs entirely in your browser.
            </p>

            {/* Display this element when the status is idle */}
            {status === 'idle' && (
                <div className="text-center border rounded p-4">
                    <p className="mb-3">
                        The AI model (~67 MB) downloads once and is cached for future visits.
                    </p>
                </div>
            )}

            {/* Display this element when the status is loading */}
            {status === 'loading' && (
                <div className="border rounded p-4">
                    <p className="mb-2">Downloading model — {progress}%</p>
                    <div className="progress mb-2">
                        <div className="progress-bar" style={{ width: `${progress}%` }} />
                    </div>
                    <small className="text-muted">
                        This only happens once — the model is cached after the first download.
                    </small>
                </div>
            )}
            {/* Display this element when the status is ready */}
            {status === 'ready' && (
                <>
                    
                </>
            )}
        </div>
    );
}