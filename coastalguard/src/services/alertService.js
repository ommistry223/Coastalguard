class AlertService {
  constructor() {
    this.ws = null;
    this.listeners = [];
    this.reconnectAttempts = 0;
    this.maxReconnectAttempts = 5;
    this.reconnectDelay = 1000;
  }

  // Connect to WebSocket server
  connect() {
    // In a real application, this would connect to an actual WebSocket server
    // For now, we'll simulate the connection
    console.log('Connecting to alert WebSocket server...');
    
    // Simulate connection
    this.ws = {
      send: (data) => {
        console.log('Sending alert data:', data);
        // Simulate receiving a response
        setTimeout(() => {
          this.onMessage({
            type: 'confirmation',
            data: {
              success: true,
              message: 'Alert sent successfully',
              timestamp: new Date().toISOString()
            }
          });
        }, 500);
      },
      close: () => {
        console.log('Closing alert WebSocket connection');
        this.onClose();
      }
    };
    
    // Simulate connection opened
    setTimeout(() => {
      this.onOpen();
    }, 100);
    
    return this.ws;
  }

  // Disconnect from WebSocket server
  disconnect() {
    if (this.ws) {
      this.ws.close();
      this.ws = null;
    }
  }

  // Send an alert
  sendAlert(alertData) {
    if (!this.ws) {
      throw new Error('Not connected to alert service');
    }
    
    const message = {
      type: 'alert',
      data: {
        ...alertData,
        id: Date.now(),
        timestamp: new Date().toISOString()
      }
    };
    
    this.ws.send(JSON.stringify(message));
  }

  // Subscribe to alerts
  subscribe(listener) {
    this.listeners.push(listener);
  }

  // Unsubscribe from alerts
  unsubscribe(listener) {
    this.listeners = this.listeners.filter(l => l !== listener);
  }

  // Handle WebSocket open event
  onOpen() {
    console.log('Alert WebSocket connection opened');
    this.reconnectAttempts = 0;
    this.notifyListeners('connection', { status: 'connected' });
  }

  // Handle WebSocket message event
  onMessage(message) {
    console.log('Received alert message:', message);
    this.notifyListeners('alert', message);
  }

  // Handle WebSocket close event
  onClose() {
    console.log('Alert WebSocket connection closed');
    this.notifyListeners('connection', { status: 'disconnected' });
    
    // Attempt to reconnect
    if (this.reconnectAttempts < this.maxReconnectAttempts) {
      this.reconnectAttempts++;
      console.log(`Attempting to reconnect (${this.reconnectAttempts}/${this.maxReconnectAttempts})...`);
      setTimeout(() => {
        this.connect();
      }, this.reconnectDelay * this.reconnectAttempts);
    }
  }

  // Handle WebSocket error event
  onError(error) {
    console.error('Alert WebSocket error:', error);
    this.notifyListeners('error', { error });
  }

  // Notify all listeners
  notifyListeners(type, data) {
    this.listeners.forEach(listener => {
      try {
        listener(type, data);
      } catch (error) {
        console.error('Error in alert listener:', error);
      }
    });
  }

  // Get connection status
  getStatus() {
    return this.ws ? 'connected' : 'disconnected';
  }
}

export default new AlertService();