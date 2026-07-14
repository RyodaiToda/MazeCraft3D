class IntersectPlane {
    constructor(n1, n2, n3, p1, p2, p3) {
      this.normal = new Vector3D(n1, n2, n3); // The normal vector of the plane
      this.point = new Vector3D(p1, p2, p3); // A point on the plane
      this.d = this.point.getDot(this.normal);
    }
  
    getLambda(Q, v) {
      return (-this.d - this.normal.getDot(Q)) / this.normal.getDot(v);
    }
  }
  