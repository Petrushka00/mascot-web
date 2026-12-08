export interface Employee{
  id: string;
  name: string;
  position: string;
  department: string;
  evaluation: number;
  status: 'active' | 'archived';

  //На будующее:
  // availability:
  //   | 'available'
  //   | 'busy'
  //   | 'partially_busy'
  //   | 'vacation'
  //   | 'sick_leave';
}
