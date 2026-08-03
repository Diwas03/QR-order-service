let ioInstance = null;
export const initSocket = (io) => {
    ioInstance = io;
    io.on('connection', (socket) => {
        console.log('⚡ Socket connected:', socket.id);
        // Join order specific room for live customer tracking
        socket.on('join_order_room', (orderId) => {
            socket.join(`order_${orderId}`);
            console.log(`📌 Socket ${socket.id} joined room order_${orderId}`);
        });
        socket.on('disconnect', () => {
            console.log('🔌 Socket disconnected:', socket.id);
        });
    });
};
export const emitNewOrder = (order) => {
    if (ioInstance) {
        ioInstance.emit('new_order', order);
    }
};
export const emitOrderStatusUpdate = (order) => {
    if (ioInstance) {
        // Broadcast to admin dashboard
        ioInstance.emit('order_status_updated', order);
        // Broadcast to specific order room for customer live tracker
        ioInstance.to(`order_${order.id}`).emit('order_status_updated', order);
    }
};
