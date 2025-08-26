class ParkingSpot {
  isfree = false;
  id = 0;

  constructor(isfree: boolean, id: number) {
    this.isfree = isfree;
    this.id = id;
  }
  getisfree(): boolean {
    return this.isfree;
  }
}
class Vehicle extends ParkingSpot {
  constructor(isfree: boolean, id: number) {
    super(isfree, id);
  }
}
class MotorCycle extends ParkingSpot {
  constructor(isfree: boolean, id: number) {
    super(isfree, id);
  }
}
class HandiCapped extends ParkingSpot {
  constructor(isfree: boolean, id: number) {
    super(isfree, id);
  }
}
class Large extends ParkingSpot {
  constructor(isfree: boolean, id: number) {
    super(isfree, id);
  }
}
