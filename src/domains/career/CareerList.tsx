import React from 'react';

import {
  CareerCompany,
  CareerDetail,
  CareerItem,
  CareerPeriod,
} from './CareerList.style';

import { Label } from '@/components/Label/Label.style';
import { career } from '@/constants/career';

function formatDate(dateStr: string) {
  const [year, month] = dateStr.split('-', 2);

  return `${year}.${month}`;
}

function CareerList() {
  const sortedCareer = [...career];

  sortedCareer.sort((a, b) => {
    if (a.endDate === null && b.endDate !== null) {
      return -1;
    }

    if (a.endDate !== null && b.endDate === null) {
      return 1;
    }

    return Date.parse(b.startDate) - Date.parse(a.startDate);
  });

  return (
    <section>
      <Label>Work</Label>
      {sortedCareer.map(item => (
        <CareerItem key={`${item.company}-${item.startDate}`}>
          <div>
            <CareerCompany>{item.company}</CareerCompany>
            <CareerDetail>{item.role}</CareerDetail>
          </div>
          <CareerPeriod>
            {formatDate(item.startDate)} ~{' '}
            {item.endDate === null ? '현재' : formatDate(item.endDate)}
          </CareerPeriod>
        </CareerItem>
      ))}
    </section>
  );
}

export default CareerList;
