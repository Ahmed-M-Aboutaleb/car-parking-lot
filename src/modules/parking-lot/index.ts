import { Address } from "@/value-objects/address";
class ParkingLot {
  private id: number;
  private name: string;
  private address: Address;
  private parkingSpots: any[] = [];
  private entrances: Entrance[] = [];
  private exits: any[] = [];
  constructor(id: number, name: string, address: Address) {
    this.id = id;
    this.name = name;
    this.address = address;
  }

  public getParkingTicket(): any {
    return null;
  }

  public isFull(): boolean {
    const freeSpots = this.parkingSpots.filter((spot) => spot.getisFree());
    return freeSpots.length === 0;
  }
}

export default ParkingLot;
