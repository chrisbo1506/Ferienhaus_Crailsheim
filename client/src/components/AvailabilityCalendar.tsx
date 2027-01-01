import React from 'react';
import Embed from '@/components/Embed';

const AvailabilityCalendar: React.FC = () => (
  <div className="overflow-hidden rounded-xl border border-mist-deep bg-white">
    <Embed
      src="https://calendar.google.com/calendar/embed?src=fewo.rossfeld%40gmail.com&ctz=Europe%2FBerlin"
      title="Availability Calendar"
      className="h-[500px]"
    />
  </div>
);

export default AvailabilityCalendar;
