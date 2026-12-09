import { Link } from "react-router-dom";

 

const BreadcrumbEvent = ({title, subtitle} : any) => {
	return (
		<>
			<section className="breadcrumb-wrapper">
				<div className="shape-1">
					<img src="assets/img/breadcrumb/shape-1.png" alt="" />
				</div>
				<div className="shape-2">
					<img src="assets/img/breadcrumb/shape-2.png" alt="" />
				</div>
				<div className="shape-3">
					<img src="assets/img/breadcrumb/shape-3.png" alt="" />
				</div>
				<div className="dot-shape">
					<img src="assets/img/breadcrumb/dot-shape.png" alt="" />
				</div>
				<div className="vector-shape">
					<img src="assets/img/breadcrumb/Vector.png" alt="" />
				</div>
				<div className="container">
					<div className="row">
						<div className="page-heading">
							<h1>{title}</h1>
							<ul className="breadcrumb-items">
								<li>
									<Link to="/">Home</Link>
								</li>
								<li className="style-2">{subtitle}</li>
							</ul>
							<div className="breadcrumb-image" style={{ display: "flex", justifyContent: "center" }}>
                              <img style={{ width: "60%" }} src="assets/img/about/abt-h.webp" alt="Students in front of The Sahyadri School building" />
                           </div>

						</div>
					</div>
				</div>
			</section>
		</>
	);
};

export default BreadcrumbEvent;
