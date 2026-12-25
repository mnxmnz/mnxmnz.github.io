import styled from '@emotion/styled';

export const ProfileWrap = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${props => props.theme.space[24]};
  margin-bottom: ${props => props.theme.space[64]};
`;
