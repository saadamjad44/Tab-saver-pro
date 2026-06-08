// Tab Saver Pro - Main JavaScript

// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
    // Get DOM elements
    const saveBtn = document.getElementById('saveBtn');
    const collectionNameInput = document.getElementById('collectionName');
    const collectionsDiv = document.getElementById('collections');
    const clearAllBtn = document.getElementById('clearAllBtn');
    const tabCountElement = document.getElementById('tabCount');

    // Update tab count on load
    updateTabCount();

    // Load and display saved collections
    loadCollections();

    // Save button click handler
    saveBtn.addEventListener('click', saveCurrentTabs);

    // Clear all button click handler
    clearAllBtn.addEventListener('click', clearAllCollections);

    // Enter key to save
    collectionNameInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            saveCurrentTabs();
        }
    });

    // Function to update tab count
    async function updateTabCount() {
        const tabs = await chrome.tabs.query({ currentWindow: true });
        tabCountElement.textContent = `${tabs.length} tabs open`;
    }

    // Function to save current tabs
    async function saveCurrentTabs() {
        const collectionName = collectionNameInput.value.trim();

        // Validate collection name
        if (!collectionName) {
            showMessage('Please enter a collection name!', 'error');
            return;
        }

        try {
            // Get all tabs in current window
            const tabs = await chrome.tabs.query({ currentWindow: true });

            // Extract only URL and title
            const tabsData = tabs.map(tab => ({
                url: tab.url,
                title: tab.title
            }));

            // Create collection object
            const collection = {
                id: Date.now(),
                name: collectionName,
                tabs: tabsData,
                count: tabsData.length,
                date: new Date().toISOString()
            };

            // Get existing collections from storage
            const result = await chrome.storage.local.get(['collections']);
            const collections = result.collections || [];

            // Add new collection
            collections.unshift(collection); // Add to beginning

            // Save to storage
            await chrome.storage.local.set({ collections: collections });

            // Show success message
            showMessage(`✅ Saved ${tabsData.length} tabs as "${collectionName}"`, 'success');

            // Clear input
            collectionNameInput.value = '';

            // Reload collections display
            loadCollections();

        } catch (error) {
            console.error('Error saving tabs:', error);
            showMessage('Error saving tabs. Please try again.', 'error');
        }
    }

    // Function to load and display collections
    async function loadCollections() {
        try {
            const result = await chrome.storage.local.get(['collections']);
            const collections = result.collections || [];

            if (collections.length === 0) {
                collectionsDiv.innerHTML = '<p class="empty-state">No saved collections yet. Save your first collection!</p>';
                return;
            }

            // Clear existing content
            collectionsDiv.innerHTML = '';

            // Create HTML for each collection
            collections.forEach(collection => {
                const collectionElement = createCollectionElement(collection);
                collectionsDiv.appendChild(collectionElement);
            });

        } catch (error) {
            console.error('Error loading collections:', error);
        }
    }

    // Function to create collection element
    function createCollectionElement(collection) {
        const div = document.createElement('div');
        div.className = 'collection-item';

        const date = new Date(collection.date);
        const formattedDate = date.toLocaleDateString() + ' ' + date.toLocaleTimeString();

        div.innerHTML = `
            <div class="collection-header">
                <div class="collection-name">${escapeHtml(collection.name)}</div>
            </div>
            <div class="collection-info">
                ${collection.count} tabs
                <span class="collection-date">${formattedDate}</span>
            </div>
            <div class="collection-actions">
                <button class="btn btn-success btn-restore" data-id="${collection.id}">
                    Restore Tabs
                </button>
                <button class="btn-delete" data-id="${collection.id}">
                    Delete
                </button>
            </div>
        `;

        // Add event listeners
        const restoreBtn = div.querySelector('.btn-restore');
        const deleteBtn = div.querySelector('.btn-delete');

        restoreBtn.addEventListener('click', () => restoreTabs(collection.id));
        deleteBtn.addEventListener('click', () => deleteCollection(collection.id));

        return div;
    }

    // Function to restore tabs
    async function restoreTabs(collectionId) {
        try {
            const result = await chrome.storage.local.get(['collections']);
            const collections = result.collections || [];
            const collection = collections.find(c => c.id === collectionId);

            if (!collection) {
                showMessage('Collection not found!', 'error');
                return;
            }

            // Open all tabs
            for (const tab of collection.tabs) {
                await chrome.tabs.create({ url: tab.url, active: false });
            }

            showMessage(`✅ Restored ${collection.tabs.length} tabs!`, 'success');

        } catch (error) {
            console.error('Error restoring tabs:', error);
            showMessage('Error restoring tabs. Please try again.', 'error');
        }
    }

    // Function to delete collection
    async function deleteCollection(collectionId) {
        if (!confirm('Are you sure you want to delete this collection?')) {
            return;
        }

        try {
            const result = await chrome.storage.local.get(['collections']);
            let collections = result.collections || [];

            // Filter out the collection to delete
            collections = collections.filter(c => c.id !== collectionId);

            // Save updated collections
            await chrome.storage.local.set({ collections: collections });

            showMessage('Collection deleted!', 'success');

            // Reload collections display
            loadCollections();

        } catch (error) {
            console.error('Error deleting collection:', error);
            showMessage('Error deleting collection. Please try again.', 'error');
        }
    }

    // Function to clear all collections
    async function clearAllCollections() {
        if (!confirm('Are you sure you want to delete ALL collections? This cannot be undone!')) {
            return;
        }

        try {
            await chrome.storage.local.set({ collections: [] });
            showMessage('All collections cleared!', 'success');
            loadCollections();
        } catch (error) {
            console.error('Error clearing collections:', error);
            showMessage('Error clearing collections. Please try again.', 'error');
        }
    }

    // Function to show messages
    function showMessage(message, type) {
        const existingMessage = document.querySelector('.success-message, .error-message');
        if (existingMessage) {
            existingMessage.remove();
        }

        const messageDiv = document.createElement('div');
        messageDiv.className = type === 'success' ? 'success-message' : 'error-message';
        messageDiv.textContent = message;

        const firstSection = document.querySelector('.section');
        firstSection.insertBefore(messageDiv, firstSection.firstChild);

        // Auto remove after 3 seconds
        setTimeout(() => {
            messageDiv.remove();
        }, 3000);
    }

    // Function to escape HTML (prevent XSS)
    function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
});
