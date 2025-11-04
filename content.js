// LinkedIn post selectors
const POST_SELECTORS = {
  container: '.feed-shared-update-v2',
  content: '.feed-shared-inline-show-more-text, .feed-shared-text',
  text: '.break-words'
};

// Track processed posts
const processedPosts = new WeakSet();

// Observer for dynamic content
let observer = null;

// Initialize
function init() {
  console.log('LinkedIn BS Filter: Initialized');
  processPosts();
  observePosts();
}

// Process all visible posts
function processPosts() {
  const posts = document.querySelectorAll(POST_SELECTORS.container);
  
  posts.forEach(post => {
    if (!processedPosts.has(post)) {
      processedPosts.add(post);
      processPost(post);
    }
  });
}

// Process individual post
async function processPost(postElement) {
  const contentElement = postElement.querySelector(POST_SELECTORS.content);
  
  if (!contentElement) return;
  
  const originalText = contentElement.innerText.trim();
  
  if (!originalText || originalText.length < 50) return;
  
  // Create summary container
  const summaryContainer = document.createElement('div');
  summaryContainer.className = 'bs-filter-summary';
  summaryContainer.innerHTML = `
    <div class="bs-filter-loading">
      <span class="bs-filter-spinner"></span>
      Generating no-BS summary...
    </div>
  `;
  
  // Replace content
  contentElement.style.display = 'none';
  contentElement.parentNode.insertBefore(summaryContainer, contentElement);
  
  try {
    const summary = await getSummary(originalText);
    
    // Convert markdown formatting to HTML
    let formattedSummary = summary
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>') // Bold
      .replace(/(https?:\/\/[^\s]+)/g, '<a href="$1" target="_blank" rel="noopener noreferrer">$1</a>'); // URLs
    
    // Convert bullet points (lines starting with *)
    const lines = formattedSummary.split('\n');
    const hasBullets = lines.some(line => line.trim().startsWith('*'));
    
    if (hasBullets) {
      formattedSummary = lines
        .map(line => {
          const trimmed = line.trim();
          if (trimmed.startsWith('* ')) {
            return '<li>' + trimmed.substring(2) + '</li>';
          }
          return trimmed ? '<p>' + trimmed + '</p>' : '';
        })
        .filter(line => line)
        .join('');
      
      // Wrap consecutive <li> elements in <ul>
      formattedSummary = formattedSummary.replace(/(<li>.*?<\/li>)+/g, '<ul>$&</ul>');
    } else {
      formattedSummary = formattedSummary.replace(/\n/g, '<br>');
    }
    
    summaryContainer.innerHTML = `
      <div class="bs-filter-content">
        <div class="bs-filter-badge">AI Summary</div>
        <div class="bs-filter-text">${formattedSummary}</div>
        <button class="bs-filter-toggle">Show Original</button>
      </div>
    `;
    
    // Toggle functionality
    const toggleBtn = summaryContainer.querySelector('.bs-filter-toggle');
    let showingOriginal = false;
    
    toggleBtn.addEventListener('click', () => {
      showingOriginal = !showingOriginal;
      contentElement.style.display = showingOriginal ? 'block' : 'none';
      summaryContainer.querySelector('.bs-filter-text').style.display = showingOriginal ? 'none' : 'block';
      toggleBtn.textContent = showingOriginal ? 'Show Summary' : 'Show Original';
    });
    
  } catch (error) {
    console.error('Failed to generate summary:', error);
    summaryContainer.innerHTML = `
      <div class="bs-filter-error">
        Failed to generate summary. <button class="bs-filter-retry">Retry</button>
      </div>
    `;
    
    summaryContainer.querySelector('.bs-filter-retry').addEventListener('click', () => {
      processPost(postElement);
    });
  }
}

// Get summary from background script
async function getSummary(text) {
  return new Promise((resolve, reject) => {
    // Check if extension context is still valid
    if (!chrome.runtime?.id) {
      reject(new Error('Extension was updated. Please refresh this page.'));
      return;
    }
    
    console.log('[LinkedIn BS Filter Content] Sending message to background script');
    
    try {
      chrome.runtime.sendMessage(
        { action: 'summarize', text: text },
        response => {
          // Check for runtime errors (extension reloaded/updated)
          if (chrome.runtime.lastError) {
            reject(new Error('Extension was updated. Please refresh this page.'));
            return;
          }
          
          console.log('[LinkedIn BS Filter Content] Received response:', response);
          if (response?.error) {
            reject(new Error(response.error));
          } else if (response?.summary) {
            resolve(response.summary);
          } else {
            reject(new Error('Invalid response from extension'));
          }
        }
      );
    } catch (error) {
      reject(new Error('Extension was updated. Please refresh this page.'));
    }
  });
}

// Observe for new posts
function observePosts() {
  observer = new MutationObserver((mutations) => {
    processPosts();
  });
  
  observer.observe(document.body, {
    childList: true,
    subtree: true
  });
}

// Start when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
