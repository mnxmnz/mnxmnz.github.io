import styled from '@emotion/styled';

export const CareerItem = styled.div`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: ${props => props.theme.space[20]};
  margin-bottom: ${props => props.theme.space[24]};

  :last-of-type {
    margin-bottom: 0;
  }
`;

export const CareerCompany = styled.p`
  font-weight: 500;
`;

export const CareerDetail = styled.p`
  font-size: ${props => props.theme.fontSize.sm};
  color: ${props => props.theme.colors.text.secondary};
`;

export const CareerPeriod = styled(CareerDetail)`
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
`;
