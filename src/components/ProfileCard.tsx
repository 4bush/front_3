import React from 'react';

type ProfileCardProps = {
  name: string;
  profession: string;
  image: string;
  isActive: boolean;
};

function ProfileCard({ name, profession, image, isActive }: ProfileCardProps) {
  return (
    <div className="card">
      <img src={image} alt={name} className="profile-img" />
      <h3>{name}</h3>
      <p>{profession}</p>
      <span className={`badge ${isActive ? 'active' : 'inactive'}`}>
        {isActive ? 'Active' : 'Inactive'}
      </span>
    </div>
  );
}

export default ProfileCard;