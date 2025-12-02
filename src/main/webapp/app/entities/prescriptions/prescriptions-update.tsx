import React, { useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Button, Col, Row } from 'reactstrap';
import { ValidatedField, ValidatedForm } from 'react-jhipster';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

import { useAppDispatch, useAppSelector } from 'app/config/store';

import { getEntities as getCustomers } from 'app/entities/customers/customers.reducer';
import { createEntity, getEntity, reset, updateEntity } from './prescriptions.reducer';

export const PrescriptionsUpdate = () => {
  const dispatch = useAppDispatch();

  const navigate = useNavigate();

  const { id } = useParams<'id'>();
  const isNew = id === undefined;

  const customers = useAppSelector(state => state.customers.entities);
  const prescriptionsEntity = useAppSelector(state => state.prescriptions.entity);
  const loading = useAppSelector(state => state.prescriptions.loading);
  const updating = useAppSelector(state => state.prescriptions.updating);
  const updateSuccess = useAppSelector(state => state.prescriptions.updateSuccess);

  const handleClose = () => {
    navigate('/prescriptions');
  };

  useEffect(() => {
    if (isNew) {
      dispatch(reset());
    } else {
      dispatch(getEntity(id));
    }

    dispatch(getCustomers({}));
  }, []);

  useEffect(() => {
    if (updateSuccess) {
      handleClose();
    }
  }, [updateSuccess]);

  const saveEntity = values => {
    if (values.id !== undefined && typeof values.id !== 'number') {
      values.id = Number(values.id);
    }

    const entity = {
      ...prescriptionsEntity,
      ...values,
      customers: customers.find(it => it.id.toString() === values.customers?.toString()),
    };

    if (isNew) {
      dispatch(createEntity(entity));
    } else {
      dispatch(updateEntity(entity));
    }
  };

  const defaultValues = () =>
    isNew
      ? {}
      : {
          ...prescriptionsEntity,
          customers: prescriptionsEntity?.customers?.id,
        };

  return (
    <div>
      <Row className="justify-content-center">
        <Col md="8">
          <h2 id="pharmacyApp.prescriptions.home.createOrEditLabel" data-cy="PrescriptionsCreateUpdateHeading">
            Create or edit a Prescriptions
          </h2>
        </Col>
      </Row>
      <Row className="justify-content-center">
        <Col md="8">
          {loading ? (
            <p>Loading...</p>
          ) : (
            <ValidatedForm defaultValues={defaultValues()} onSubmit={saveEntity}>
              {!isNew ? (
                <ValidatedField name="id" required readOnly id="prescriptions-id" label="ID" validate={{ required: true }} />
              ) : null}
              <ValidatedField label="Doctor Name" id="prescriptions-doctorName" name="doctorName" data-cy="doctorName" type="text" />
              <ValidatedField
                label="Prescription Date"
                id="prescriptions-prescriptionDate"
                name="prescriptionDate"
                data-cy="prescriptionDate"
                type="date"
              />
              <ValidatedField label="Notes" id="prescriptions-notes" name="notes" data-cy="notes" type="textarea" />
              <ValidatedField id="prescriptions-customers" name="customers" data-cy="customers" label="Customers" type="select">
                <option value="" key="0" />
                {customers
                  ? customers.map(otherEntity => (
                      <option value={otherEntity.id} key={otherEntity.id}>
                        {otherEntity.id}
                      </option>
                    ))
                  : null}
              </ValidatedField>
              <Button tag={Link} id="cancel-save" data-cy="entityCreateCancelButton" to="/prescriptions" replace color="info">
                <FontAwesomeIcon icon="arrow-left" />
                &nbsp;
                <span className="d-none d-md-inline">Back</span>
              </Button>
              &nbsp;
              <Button color="primary" id="save-entity" data-cy="entityCreateSaveButton" type="submit" disabled={updating}>
                <FontAwesomeIcon icon="save" />
                &nbsp; Save
              </Button>
            </ValidatedForm>
          )}
        </Col>
      </Row>
    </div>
  );
};

export default PrescriptionsUpdate;
