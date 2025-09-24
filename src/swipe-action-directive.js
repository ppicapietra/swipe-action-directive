/**
 * Swipe Action Directive
 * A simple click counter directive for demonstration
 * 
 * Usage: <swipe-action action-text="Swipe to confirm" on-confirm="onConfirm()"></swipe-action>
 */

( function () {
    'use strict';

    angular
        .module( 'ppicamodules', [] )
        .directive( 'swipeAction', swipeActionDirective );

    function swipeActionDirective() {
        return {
            restrict: 'E',
            scope: {
                actionText: '@?',   // action to perform
                onConfirm: '&',      // callback
            },
            templateUrl: 'templates/swipe-action.html',
            link: function ( scope, element, attrs ) {
                scope.actionText = scope.actionText || "Swipe to confirm";

                const slider = element[ 0 ].querySelector( ".slider-trigger-container" );
                const handle = slider.querySelector( ".slider-trigger-handle" );
                const progress = slider.querySelector( ".slider-trigger-progress" );

                let isDragging = false;
                let startX = 0;
                const sliderWidth = slider.offsetWidth;
                const handleWidth = handle.offsetWidth;
                const maxPos = sliderWidth - handleWidth;

                function startDrag( x ) {
                    if ( scope.isDisabled || handle.classList.contains( "locked" ) ) return;
                    isDragging = true;
                    startX = x - handle.offsetLeft;
                    handle.style.transition = "none";
                    progress.style.transition = "none";
                }

                function moveDrag( x ) {
                    if ( !isDragging ) return;
                    let newX = x - startX;
                    newX = Math.max( 0, Math.min( maxPos, newX ) );
                    handle.style.left = newX + "px";
                    progress.style.width = ( newX + handleWidth / 2 ) + "px";
                }

                function endDrag() {
                    if ( !isDragging ) return;
                    isDragging = false;
                    handle.style.transition = "left 0.3s ease";
                    progress.style.transition = "width 0.3s ease";

                    if ( handle.offsetLeft >= maxPos * 0.97 ) {
                        handle.style.left = maxPos + "px";
                        progress.style.width = "100%";
                        handle.classList.add( "locked" );
                        if ( scope.onConfirm ) {
                            $timeout( () => scope.onConfirm() ); // callback angular-safe
                        }
                    } else {
                        handle.style.left = "0px";
                        progress.style.width = "0px";
                    }
                }

                // Mouse
                handle.addEventListener( "mousedown", e => startDrag( e.clientX ) );
                document.addEventListener( "mousemove", e => moveDrag( e.clientX ) );
                document.addEventListener( "mouseup", endDrag );

                // Touch
                handle.addEventListener( "touchstart", e => startDrag( e.touches[ 0 ].clientX ) );
                document.addEventListener( "touchmove", e => {
                    moveDrag( e.touches[ 0 ].clientX );
                    e.preventDefault();
                }, { passive: false } );
                document.addEventListener( "touchend", endDrag );

                // Observar cambios en el atributo "disabled"
                attrs.$observe( 'disabled', function ( value ) {
                    if ( value ) { // considerar que el atributo sin valor también significa true
                        slider.classList.add( "disabled" );
                        scope.isDisabled = true;
                    } else {
                        slider.classList.remove( "disabled" );
                        scope.isDisabled = false;
                    }
                } );
            }
        };
    }
} )();