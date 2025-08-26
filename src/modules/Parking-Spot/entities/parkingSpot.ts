abstract class ParkingSpot {
  isfree = true;
  id = 0;

  constructor(isfree: boolean, id: number) {
    this.isfree = isfree;
    this.id = id;
  }
  getisfree(): boolean {
    return this.isfree;
  }
}
