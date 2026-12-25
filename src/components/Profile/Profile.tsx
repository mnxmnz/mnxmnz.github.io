import React from 'react';

import Description from './Description';
import { ProfileWrap } from './Profile.style';
import ProfileImg from './ProfileImg';

function Profile() {
  return (
    <ProfileWrap>
      <Description />
      <ProfileImg />
    </ProfileWrap>
  );
}

export default Profile;
