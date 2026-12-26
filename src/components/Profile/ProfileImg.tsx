import React from 'react';

import { Img } from './ProfileImg.style';

import useProfileImage from '@/hooks/useProfileImage';
import { getPlaceholderStyle } from '@/utils/getPlaceholderStyle';

function ProfileImg() {
  const profile = useProfileImage();

  return (
    <Img
      image={profile.childImageSharp.gatsbyImageData}
      alt="김민지 프로필 사진"
      style={getPlaceholderStyle(profile.childImageSharp.gatsbyImageData)}
    />
  );
}

export default ProfileImg;
