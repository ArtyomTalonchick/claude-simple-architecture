import { useEffect } from 'react';

export const ProfileCard = () => {
  useEffect(() => {
    document.title = 'Profile';
  }, []);
  return (
    <section>
      <p>Member since 2020</p>
    </section>
  );
};
