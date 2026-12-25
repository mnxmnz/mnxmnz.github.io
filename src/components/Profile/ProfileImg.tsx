import React from 'react';

import { Img } from './ProfileImg.style';

import useProfileImage from '@/hooks/useProfileImage';

function ProfileImg() {
  const profile = useProfileImage();

  return (
    <Img
      image={profile.childImageSharp.gatsbyImageData}
      alt="김민지 프로필 사진"
    />
  );
}

export default ProfileImg;
