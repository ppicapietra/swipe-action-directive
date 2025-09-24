/**
 * Demo App for Swipe Action Directive
 */

(function() {
    'use strict';

    angular
        .module('demoApp', ['ppicamodules'])
        .controller('DemoController', DemoController);

    function DemoController($scope, $timeout) {
        // Initialize confirmation states
        $scope.basicConfirmed = false;
        $scope.deleteConfirmed = false;
        $scope.saveConfirmed = false;
        $scope.sendConfirmed = false;
        $scope.purchaseConfirmed = false;
        $scope.disabledConfirmed = false;

        // Basic confirmation handler
        $scope.onBasicConfirm = function() {
            console.log('Basic confirmation triggered');
            $scope.basicConfirmed = true;
            showNotification('Basic action confirmed!', 'success');
        };

        // Delete confirmation handler
        $scope.onDeleteConfirm = function() {
            console.log('Delete confirmation triggered');
            $scope.deleteConfirmed = true;
            showNotification('Delete action confirmed!', 'warning');
        };

        // Save confirmation handler
        $scope.onSaveConfirm = function() {
            console.log('Save confirmation triggered');
            $scope.saveConfirmed = true;
            showNotification('Save action confirmed!', 'success');
        };

        // Send confirmation handler
        $scope.onSendConfirm = function() {
            console.log('Send confirmation triggered');
            $scope.sendConfirmed = true;
            showNotification('Send action confirmed!', 'info');
        };

        // Purchase confirmation handler
        $scope.onPurchaseConfirm = function() {
            console.log('Purchase confirmation triggered');
            $scope.purchaseConfirmed = true;
            showNotification('Purchase action confirmed!', 'success');
        };

        // Disabled confirmation handler (should not be called)
        $scope.onDisabledConfirm = function() {
            console.log('Disabled confirmation triggered - this should not happen!');
            $scope.disabledConfirmed = true;
            showNotification('This should not appear!', 'error');
        };

        // Reset all confirmations
        $scope.resetAll = function() {
            $scope.basicConfirmed = false;
            $scope.deleteConfirmed = false;
            $scope.saveConfirmed = false;
            $scope.sendConfirmed = false;
            $scope.purchaseConfirmed = false;
            $scope.disabledConfirmed = false;
            
            // Reset all swipe action elements
            const swipeElements = document.querySelectorAll('swipe-action');
            swipeElements.forEach(function(element) {
                const handle = element.querySelector('.slider-trigger-handle');
                const progress = element.querySelector('.slider-trigger-progress');
                
                if (handle && progress) {
                    handle.style.left = '0px';
                    handle.style.transition = 'left 0.3s ease';
                    progress.style.width = '0px';
                    progress.style.transition = 'width 0.3s ease';
                    handle.classList.remove('locked');
                }
            });
            
            showNotification('All confirmations reset!', 'info');
        };

        // Helper function to show notifications
        function showNotification(message, type) {
            // Create notification element
            const notification = document.createElement('div');
            notification.className = `notification notification-${type}`;
            notification.textContent = message;
            
            // Add styles
            notification.style.cssText = `
                position: fixed;
                top: 20px;
                right: 20px;
                padding: 12px 20px;
                border-radius: 6px;
                color: white;
                font-weight: 500;
                z-index: 1000;
                animation: slideIn 0.3s ease;
                max-width: 300px;
                word-wrap: break-word;
            `;
            
            // Set background color based on type
            const colors = {
                success: '#28a745',
                warning: '#ffc107',
                info: '#17a2b8',
                error: '#dc3545'
            };
            notification.style.backgroundColor = colors[type] || colors.info;
            
            // Add to page
            document.body.appendChild(notification);
            
            // Remove after 3 seconds
            $timeout(function() {
                if (notification.parentNode) {
                    notification.style.animation = 'slideOut 0.3s ease';
                    $timeout(function() {
                        if (notification.parentNode) {
                            notification.parentNode.removeChild(notification);
                        }
                    }, 300);
                }
            }, 3000);
        }

        // Add CSS animations for notifications
        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideIn {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
            
            @keyframes slideOut {
                from {
                    transform: translateX(0);
                    opacity: 1;
                }
                to {
                    transform: translateX(100%);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
})();
