/**
 * Every scene in this edition of MotiveGrids.
 * Import individual scenes (`motivegrids/scenes/pond-health`) to keep bundles small;
 * use this index when you need the whole catalog (galleries, pickers).
 */
import pondHealth from './pond-health.js';
import feedingCycle from './feeding-cycle.js';
import propertyDiscovery from './property-discovery.js';
import inquiryPipeline from './inquiry-pipeline.js';
import appointmentBooking from './appointment-booking.js';
import patientJourney from './patient-journey.js';
import learningProgress from './learning-progress.js';
import certificateEarned from './certificate-earned.js';
import orderJourney from './order-journey.js';
import inventoryAlert from './inventory-alert.js';
import packageRoute from './package-route.js';
import deliveryComplete from './delivery-complete.js';

export {
  pondHealth, feedingCycle, propertyDiscovery, inquiryPipeline, appointmentBooking, patientJourney,
  learningProgress, certificateEarned, orderJourney, inventoryAlert, packageRoute, deliveryComplete,
};

export const scenes = [
  pondHealth, feedingCycle, propertyDiscovery, inquiryPipeline, appointmentBooking, patientJourney,
  learningProgress, certificateEarned, orderJourney, inventoryAlert, packageRoute, deliveryComplete,
];

export default scenes;
