
import { pipeline, env } from '@huggingface/transformers';

// Don't look for models on the local dev server
env.allowLocalModels = false;

// Don't serve stale responses from the browser's Cache API.
// (A previous failed load may have cached an HTML error page,
// this prevents that bad cache entry from being used.)
env.useBrowserCache = false;

// The Singleton pattern ensures the model is only loaded once,
// even if multiple messages arrive while it is still loading.
class SentimentPipeline {
    static task = 'sentiment-analysis';
    static model = 'Xenova/distilbert-base-uncased-finetuned-sst-2-english';
    static instance = null;

    static async getInstance(progressCallback = null) {
        if (this.instance === null) {
            this.instance = pipeline(this.task, this.model, { progressCallback });
        }
        return this.instance;
    }
}

// Receive messages from Component jsx
self.addEventListener('message', async (event) => {
    console.log('Worker received message:', event.data);

    // Load the model, downloads on first call, reuses the cache after that
    const classifier = await SentimentPipeline.getInstance((x) => {
        console.log(`Loading progress: ${x}%`);
        // Send loading progress back to the jsx
        self.postMessage({ status: 'progress', progress: x });
    });

    console.log('Model loaded:', classifier);

    // Tell component the model is ready
    self.postMessage({ status: 'ready' });

    console.log('Worker is ready to analyze text.');

    // If we were only asked to load the model (no text), stop here
    if (!event.data.review) return;

    console.log('Analyzing:', event.data.review.message);

    // Run sentiment analysis and send the result back
    const output = await classifier(event.data.review.message);

    console.log('Analysis complete:', output);
    
    self.postMessage({ status: 'complete', output, review: event.data.review });

    console.log('Worker sent analysis result back to main thread.');
});

