import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Button, Col, Row } from 'reactstrap';
import { TextFormat } from 'react-jhipster';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

import { APP_LOCAL_DATE_FORMAT } from 'app/config/constants';
import { useAppDispatch, useAppSelector } from 'app/config/store';

import { getEntity } from './prescriptions.reducer';

export const PrescriptionsDetail = () => {
  const dispatch = useAppDispatch();

  const { id } = useParams<'id'>();

  useEffect(() => {
    dispatch(getEntity(id));
  }, []);

  const prescriptionsEntity = useAppSelector(state => state.prescriptions.entity);
  return (
    <Row>
      <Col md="8">
        <h2 data-cy="prescriptionsDetailsHeading">Prescriptions</h2>
        <dl className="jh-entity-details">
          <dt>
            <span id="id">ID</span>
          </dt>
          <dd>{prescriptionsEntity.id}</dd>
          <dt>
            <span id="doctorName">Doctor Name</span>
          </dt>
          <dd>{prescriptionsEntity.doctorName}</dd>
          <dt>
            <span id="prescriptionDate">Prescription Date</span>
          </dt>
          <dd>
            {prescriptionsEntity.prescriptionDate ? (
              <TextFormat value={prescriptionsEntity.prescriptionDate} type="date" format={APP_LOCAL_DATE_FORMAT} />
            ) : null}
          </dd>
          <dt>
            <span id="notes">Notes</span>
          </dt>
          <dd>{prescriptionsEntity.notes}</dd>
          <dt>Customers</dt>
          <dd>{prescriptionsEntity.customers ? prescriptionsEntity.customers.id : ''}</dd>
        </dl>
        <Button tag={Link} to="/prescriptions" replace color="info" data-cy="entityDetailsBackButton">
          <FontAwesomeIcon icon="arrow-left" /> <span className="d-none d-md-inline">Back</span>
        </Button>
        &nbsp;
        <Button tag={Link} to={`/prescriptions/${prescriptionsEntity.id}/edit`} replace color="primary">
          <FontAwesomeIcon icon="pencil-alt" /> <span className="d-none d-md-inline">Edit</span>
        </Button>
      </Col>
    </Row>
  );
};

export default PrescriptionsDetail;
